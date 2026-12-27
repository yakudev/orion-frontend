import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { orionApi } from '@/api/orion.api'
import { useChatStore } from '@/stores/chat.store'

describe('chat store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('stores the reply and reuses the session', async () => {
    const send = vi
      .spyOn(orionApi.chat, 'send')
      .mockResolvedValue({ sessionId: 's1', message: 'Registrado', timestamp: '' })

    const store = useChatStore()
    await store.sendMessage('gasté 10 soles')
    await store.sendMessage('y 5 más')

    expect(store.messages).toHaveLength(4)
    expect(send).toHaveBeenLastCalledWith('y 5 más', 's1')
  })

  it('removes the optimistic message when the request fails', async () => {
    vi.spyOn(orionApi.chat, 'send').mockRejectedValue(new Error('offline'))

    const store = useChatStore()
    await store.sendMessage('hola')

    expect(store.messages).toHaveLength(0)
    expect(store.error).not.toBeNull()
  })
})
