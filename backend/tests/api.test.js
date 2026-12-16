process.env.NODE_ENV = 'test';

import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import bcrypt from 'bcryptjs';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import Admin from '../src/models/Admin.js';
import Enquiry from '../src/models/Enquiry.js';
import { uploadsDir } from '../src/middleware/upload.js';

let mongoServer;
const ADMIN_EMAIL = 'admin@zentratechnologies.official.com';
const ADMIN_PASSWORD = 'adminmahesh';

describe('Zentra Technologies Backend API & Security Suite', () => {
  let agent;

  before(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, salt);
    await Admin.create({
      name: 'Zentra Admin',
      email: ADMIN_EMAIL,
      passwordHash,
      role: 'admin',
    });

    agent = request.agent(app);
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it('GET /api/health returns 200 OK', async () => {
    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
  });

  it('rejects unauthenticated access to protected admin routes', async () => {
    const res = await request(app).get('/api/dashboard/analytics');
    assert.equal(res.status, 401);

    const createRes = await request(app)
      .post('/api/services')
      .send({ title: 'Unauthorized', shortDescription: 'x', description: 'y' });
    assert.equal(createRes.status, 401);
  });

  it('authenticates admin via HTTP-only cookie and rejects invalid credentials', async () => {
    const badRes = await agent
      .post('/api/auth/login')
      .send({ email: ADMIN_EMAIL, password: 'WrongPassword!' });
    assert.equal(badRes.status, 401);

    const goodRes = await agent
      .post('/api/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    assert.equal(goodRes.status, 200);
    assert.equal(goodRes.body.data.admin.email, ADMIN_EMAIL);

    const cookies = goodRes.headers['set-cookie'] || [];
    assert.ok(
      cookies.some((c) => c.includes('HttpOnly')),
      'Auth cookie must be HttpOnly'
    );

    const meRes = await agent.get('/api/auth/me');
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.data.admin.email, ADMIN_EMAIL);
  });

  it('performs full CRUD on Services, Projects, Pricing, Testimonials, Blogs, and Settings', async () => {
    // Service CRUD
    const srvCreate = await agent.post('/api/services').send({
      title: 'Cloud DevOps Engineering',
      shortDescription: 'CI/CD and cloud infrastructure',
      description: 'Full automated deployment pipelines.',
      features: ['Docker', 'Zero-downtime deploys'],
      isFeatured: true,
    });
    assert.equal(srvCreate.status, 201);
    const serviceId = srvCreate.body.data._id;

    const srvPublic = await request(app).get('/api/services');
    assert.equal(srvPublic.status, 200);
    assert.ok(srvPublic.body.data.some((s) => s._id === serviceId));

    const srvUpdate = await agent
      .put(`/api/services/${serviceId}`)
      .send({ title: 'Cloud & DevOps Engineering' });
    assert.equal(srvUpdate.status, 200);
    assert.equal(srvUpdate.body.data.title, 'Cloud & DevOps Engineering');

    // Project CRUD
    const projCreate = await agent.post('/api/projects').send({
      title: 'NovaPay Portal',
      category: 'Full Stack Development',
      summary: 'Cross-border merchant dashboard',
      description: 'Built with React and Node.js.',
      techStack: ['React', 'Node.js', 'MongoDB'],
      isFeatured: true,
    });
    assert.equal(projCreate.status, 201);
    const projectId = projCreate.body.data._id;

    const projUpdate = await agent
      .put(`/api/projects/${projectId}`)
      .send({ isFeatured: false });
    assert.equal(projUpdate.status, 200);
    assert.equal(projUpdate.body.data.isFeatured, false);

    // Pricing CRUD
    const priceCreate = await agent.post('/api/pricing').send({
      name: 'Enterprise Custom',
      priceINR: 149999,
      priceUSD: 2499,
      billingCycle: 'one-time',
      description: 'Dedicated engineering squad',
      features: ['SLA', 'Security Audit'],
    });
    assert.equal(priceCreate.status, 201);
    const pricingId = priceCreate.body.data._id;

    // Testimonial CRUD
    const testCreate = await agent.post('/api/testimonials').send({
      clientName: 'Riya Kapoor',
      role: 'Founder',
      company: 'NovaPay',
      quote: 'Outstanding engineering quality.',
      rating: 5,
    });
    assert.equal(testCreate.status, 201);
    const testimonialId = testCreate.body.data._id;

    // Blog CRUD
    const blogCreate = await agent.post('/api/blogs').send({
      title: 'Scaling Node.js APIs Securely',
      excerpt: 'Best practices for production Express services.',
      content: 'Detailed engineering guide content.',
      category: 'Engineering',
    });
    assert.equal(blogCreate.status, 201);
    const blogId = blogCreate.body.data._id;

    // Settings update (contact, social links, SEO, legal pages)
    const settingsRes = await agent.put('/api/settings').send({
      contact: {
        email: 'contact@zentratechnologies.com',
        phone: '+91 90000 11111',
      },
      seo: {
        home: {
          title: 'Zentra Updated SEO Title',
          description: 'Updated description',
        },
      },
    });
    assert.equal(settingsRes.status, 200);
    assert.equal(
      settingsRes.body.data.contact.email,
      'contact@zentratechnologies.com'
    );

    // Dashboard analytics reflects counts
    const dashRes = await agent.get('/api/dashboard/analytics');
    assert.equal(dashRes.status, 200);
    assert.equal(dashRes.body.data.counts.services, 1);
    assert.equal(dashRes.body.data.counts.projects, 1);

    // Cleanup deletions
    assert.equal((await agent.delete(`/api/services/${serviceId}`)).status, 200);
    assert.equal((await agent.delete(`/api/projects/${projectId}`)).status, 200);
    assert.equal((await agent.delete(`/api/pricing/${pricingId}`)).status, 200);
    assert.equal(
      (await agent.delete(`/api/testimonials/${testimonialId}`)).status,
      200
    );
    assert.equal((await agent.delete(`/api/blogs/${blogId}`)).status, 200);
  });

  it('validates enquiries, traps honeypot spam, and manages enquiries in admin', async () => {
    const invalidRes = await request(app).post('/api/enquiries').send({
      name: 'A',
      email: 'not-an-email',
      phone: '123',
      service: '',
      message: 'short',
    });
    assert.equal(invalidRes.status, 400);

    // Honeypot spam should pretend success without persisting
    const spamRes = await request(app).post('/api/enquiries').send({
      name: 'Bot Spammer',
      email: 'bot@spam.example',
      phone: '+1 555 000 0000',
      service: 'Website Development',
      message: 'Buy cheap traffic right now!',
      website: 'http://spam.example',
    });
    assert.equal(spamRes.status, 201);
    assert.equal(
      await Enquiry.countDocuments({ email: 'bot@spam.example' }),
      0
    );

    // Valid enquiry persists
    const validRes = await request(app).post('/api/enquiries').send({
      name: 'Vikram Singh',
      email: 'vikram@startup.in',
      phone: '+91 98111 22333',
      service: 'Full Stack Development',
      message: 'Looking to build an e-learning SaaS MVP with React and Node.',
    });
    assert.equal(validRes.status, 201);
    const enquiryId = validRes.body.data.id;

    const listRes = await agent.get('/api/enquiries/admin/all');
    assert.equal(listRes.status, 200);
    assert.ok(listRes.body.data.some((e) => e._id === enquiryId));

    const updateRes = await agent.put(`/api/enquiries/${enquiryId}`).send({
      status: 'replied',
      adminNotes: 'Sent discovery call invite.',
    });
    assert.equal(updateRes.status, 200);
    assert.equal(updateRes.body.data.status, 'replied');

    const delRes = await agent.delete(`/api/enquiries/${enquiryId}`);
    assert.equal(delRes.status, 200);
  });

  it('handles image upload validation, listing, and deletion', async () => {
    // Reject invalid file type
    const badUpload = await agent
      .post('/api/media/upload')
      .attach('image', Buffer.from('not-an-image'), {
        filename: 'test.txt',
        contentType: 'text/plain',
      });
    assert.equal(badUpload.status, 400);

    // Minimal valid 1x1 PNG bytes
    const pngBase64 =
      'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
    const goodUpload = await agent
      .post('/api/media/upload')
      .attach('image', Buffer.from(pngBase64, 'base64'), {
        filename: 'logo.png',
        contentType: 'image/png',
      });
    assert.equal(goodUpload.status, 201);
    const mediaId = goodUpload.body.data._id;
    const filename = goodUpload.body.data.filename;

    const savedFilePath = path.join(uploadsDir, filename);
    const stat = await fs.stat(savedFilePath);
    assert.ok(stat.size > 0);

    const deleteRes = await agent.delete(`/api/media/${mediaId}`);
    assert.equal(deleteRes.status, 200);
  });

  it('implements secure password recovery without revealing email existence', async () => {
    // Unknown email still returns generic 200
    const unknownRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'nonexistent@example.com' });
    assert.equal(unknownRes.status, 200);

    // Known email sets hashed token in DB (never plaintext)
    const knownRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: ADMIN_EMAIL });
    assert.equal(knownRes.status, 200);
    assert.equal(knownRes.body.message, unknownRes.body.message);

    // Set a known raw token via model method to verify hashing & reset flow
    const admin = await Admin.findOne({ email: ADMIN_EMAIL }).select(
      '+resetPasswordTokenHash +resetPasswordExpires'
    );
    const rawToken = admin.createPasswordResetToken(15);
    await admin.save();

    const expectedHash = crypto
      .createHash('sha256')
      .update(rawToken)
      .digest('hex');
    assert.equal(admin.resetPasswordTokenHash, expectedHash);
    assert.notEqual(admin.resetPasswordTokenHash, rawToken);

    const verifyRes = await request(app).get(
      `/api/auth/verify-reset-token/${rawToken}`
    );
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyRes.body.data.valid, true);

    const newPassword = 'RotatedSecurePassword!2026';
    const resetRes = await request(app)
      .post(`/api/auth/reset-password/${rawToken}`)
      .send({ password: newPassword });
    assert.equal(resetRes.status, 200);

    // Token must be invalidated after use
    const reuseRes = await request(app)
      .post(`/api/auth/reset-password/${rawToken}`)
      .send({ password: 'AnotherPassword!2026' });
    assert.equal(reuseRes.status, 400);

    // Old password fails, new password succeeds
    const oldLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    assert.equal(oldLogin.status, 401);

    const newLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: ADMIN_EMAIL, password: newPassword });
    assert.equal(newLogin.status, 200);
  });
});

