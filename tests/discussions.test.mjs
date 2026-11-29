import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createClient } from '@supabase/supabase-js';
import { fetchDiscussionItems } from '../lib/discussions.ts';

function createTestClient(response, status = 200) {
  const requests = [];
  const client = createClient('http://localhost:54329', 'test-key', {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: async (url) => {
        requests.push(new URL(url));
        return new Response(JSON.stringify(response), {
          status,
          headers: { 'Content-Type': 'application/json' },
        });
      },
    },
  });
  return { client, requests };
}

test('loads approved proposals and visible discussions in one request, newest activity first', async () => {
  const latestComment = {
    id: 'latest',
    content: 'Latest comment',
    created_at: '2026-11-25T00:00:00Z',
  };
  const olderComment = {
    id: 'older',
    content: 'Older comment',
    created_at: '2026-11-02T00:00:00Z',
  };
  const process = { id: 'process', title: 'Education process' };
  const { client, requests } = createTestClient([
    {
      id: 'newer-proposal',
      created_at: '2026-11-20T00:00:00Z',
      process,
      discussions: [],
    },
    {
      id: 'older-proposal',
      created_at: '2026-11-01T00:00:00Z',
      process,
      discussions: [latestComment, olderComment],
    },
  ]);

  const items = await fetchDiscussionItems(client);

  assert.equal(requests.length, 1);
  const [request] = requests;
  assert.equal(request.pathname, '/rest/v1/proposals');
  assert.equal(request.searchParams.get('status'), 'eq.approved');
  assert.equal(
    request.searchParams.get('select'),
    '*,process:processes!inner(*),discussions(*)'
  );
  assert.equal(request.searchParams.get('discussions.is_deleted'), 'eq.false');
  assert.equal(
    request.searchParams.get('discussions.order'),
    'created_at.desc'
  );
  assert.deepEqual(
    items.map((item) => item.proposal.id),
    ['older-proposal', 'newer-proposal']
  );
  assert.deepEqual(items[0].comments, [latestComment, olderComment]);
  assert.equal(items[0].recent_activity, latestComment.created_at);
  assert.deepEqual(items[0].proposal.process, process);
  assert.deepEqual(items[1].comments, []);
  assert.equal(items[1].recent_activity, '2026-11-20T00:00:00Z');
});

test('returns an empty index when there are no approved proposals', async () => {
  const { client, requests } = createTestClient([]);
  assert.deepEqual(await fetchDiscussionItems(client), []);
  assert.equal(requests.length, 1);
});

test('propagates query failures rather than returning an empty successful index', async () => {
  const error = {
    code: '42501',
    message: 'permission denied',
    details: null,
    hint: null,
  };
  const { client } = createTestClient(error, 403);
  await assert.rejects(fetchDiscussionItems(client), (received) => {
    assert.equal(received.code, error.code);
    assert.equal(received.message, error.message);
    return true;
  });
});
