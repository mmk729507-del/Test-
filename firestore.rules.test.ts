import { 
  assertFails, 
  assertSucceeds, 
  initializeTestEnvironment,
  RulesTestEnvironment 
} from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, collection, serverTimestamp } from 'firebase/firestore';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, it, beforeAll, afterAll, beforeEach } from 'vitest';

let testEnv: RulesTestEnvironment;
const PROJECT_ID = 'test-project';
const BOOTSTRAP_ADMIN_EMAIL = 'mmk729507@gmail.com';

describe('Firestore Security Rules', () => {
  beforeAll(async () => {
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        rules: readFileSync(resolve(__dirname, './firestore.rules'), 'utf8'),
        host: 'localhost',
        port: 8080,
      },
    });
  });

  afterAll(async () => {
    await testEnv.cleanup();
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
  });

  function getBaseLead() {
    return {
      fullName: 'John Doe',
      email: 'john@example.com',
      phoneNumber: '123456789',
      solutionArea: 'Process Automation',
      brief: 'Need more automation.',
      createdAt: serverTimestamp(),
      status: 'new'
    };
  }

  it('allows anyone to create a lead with correct schema', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    await assertSucceeds(setDoc(doc(unauthedDb, 'leads', 'lead123'), getBaseLead()));
  });

  it('fails if non-admin tries to read leads', async () => {
    const authedDb = testEnv.authenticatedContext('user123', { email: 'user@example.com', email_verified: true }).firestore();
    await assertFails(getDoc(doc(authedDb, 'leads', 'lead123')));
    await assertFails(getDocs(collection(authedDb, 'leads')));
  });

  it('allows bootstrap admin to read leads', async () => {
    const adminDb = testEnv.authenticatedContext('admin123', { 
      email: BOOTSTRAP_ADMIN_EMAIL, 
      email_verified: true 
    }).firestore();
    await assertSucceeds(getDocs(collection(adminDb, 'leads')));
  });

  it('fails if status is not "new" on creation', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    const badLead = { ...getBaseLead(), status: 'contacted' };
    await assertFails(setDoc(doc(unauthedDb, 'leads', 'lead123'), badLead));
  });

  it('fails if createdAt is not serverTimestamp on creation', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    const badLead = { ...getBaseLead(), createdAt: new Date() };
    await assertFails(setDoc(doc(unauthedDb, 'leads', 'lead123'), badLead));
  });

  it('prevents shadow field injection', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    const badLead = { ...getBaseLead(), isSecretAdmin: true };
    await assertFails(setDoc(doc(unauthedDb, 'leads', 'lead123'), badLead));
  });

  it('prevents admin self-escalation', async () => {
    const authedDb = testEnv.authenticatedContext('user123', { email: 'user@example.com', email_verified: true }).firestore();
    await assertFails(setDoc(doc(authedDb, 'admins', 'user123'), { 
      email: 'user@example.com', 
      addedAt: serverTimestamp() 
    }));
  });

  it('enforces string length limits (brief)', async () => {
    const unauthedDb = testEnv.unauthenticatedContext().firestore();
    const longBrief = 'a'.repeat(5001);
    const badLead = { ...getBaseLead(), brief: longBrief };
    await assertFails(setDoc(doc(unauthedDb, 'leads', 'lead123'), badLead));
  });

  it('denies deletion for non-admins', async () => {
    const authedDb = testEnv.authenticatedContext('user123', { email: 'user@example.com', email_verified: true }).firestore();
    await assertFails(deleteDoc(doc(authedDb, 'leads', 'lead123')));
  });

  it('denies update of immutable fields (createdAt)', async () => {
    const adminDb = testEnv.authenticatedContext('admin123', { 
      email: BOOTSTRAP_ADMIN_EMAIL, 
      email_verified: true 
    }).firestore();
    
    // Seed
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await setDoc(doc(context.firestore(), 'leads', 'lead123'), {
        ...getBaseLead(),
        createdAt: new Date('2020-01-01')
      });
    });

    await assertFails(updateDoc(doc(adminDb, 'leads', 'lead123'), { 
      createdAt: serverTimestamp() 
    }));
  });
});
