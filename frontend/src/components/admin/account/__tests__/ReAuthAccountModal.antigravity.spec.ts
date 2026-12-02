import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const source = readFileSync(
  resolve(process.cwd(), 'src/components/admin/account/ReAuthAccountModal.vue'),
  'utf8'
)

describe('ReAuthAccountModal Antigravity code exchange', () => {
  it('saves new OAuth credentials through the account credential merge', () => {
    const exchangeStart = source.indexOf('await antigravityOAuth.exchangeAuthCode(')
    expect(exchangeStart).toBeGreaterThan(-1)
    const nextProvider = source.indexOf('} else if (isGrok.value)', exchangeStart)
    expect(nextProvider).toBeGreaterThan(exchangeStart)
    const exchange = source.slice(exchangeStart, nextProvider)

    expect(exchange).toContain('antigravityOAuth.buildCredentials(tokenInfo)')
    expect(exchange).toContain('adminAPI.accounts.applyOAuthCredentials(')
    expect(exchange).not.toContain('adminAPI.accounts.update(')
    expect(exchange).not.toContain('adminAPI.accounts.clearError(')
  })
})
