import { describe, expect, it, vi } from 'vitest';
import { scopedSecretResolver, type SecretProvider } from '../src/index.js';

describe('secret provider boundary', () => {
  it('gives plugins a scoped resolver without exposing the provider', async () => {
    const get = vi.fn<SecretProvider['get']>().mockResolvedValue('resolved-secret');
    const organizationId = 'organization-a';
    const reference = `secret://${organizationId}/identity/provider/client`;
    const resolver = scopedSecretResolver({ get }, reference, {
      organizationId,
      pluginId: '@handstack/plugin-oidc',
    });
    await expect(resolver()).resolves.toBe('resolved-secret');
    expect(get).toHaveBeenCalledWith(reference, {
      organizationId,
      pluginId: '@handstack/plugin-oidc',
    });
  });
});
