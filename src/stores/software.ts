import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../services/supabase'
import type { RealtimePostgresChangesPayload } from '@supabase/supabase-js'

export interface Software {
  id: string
  name: string
  description: string
  status: 'todo' | 'in_progress' | 'done' | 'archived'
  tags: string[]
  source_url?: string
  created_at: string
}

export const useSoftwareStore = defineStore('software', () => {
  const softwares = ref<Software[]>([])
  const isLoading = ref(false)

  // 获取所有软件
  async function fetchSoftwares() {
    isLoading.value = true
    const { data, error } = await supabase
      .from('softwares')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (!error && data) {
      softwares.value = data
    }
    isLoading.value = false
  }

  // 订阅实时更新
  function subscribeToChanges() {
    supabase
      .channel('softwares_changes')
      .on(
        'postgres_changes', 
        { event: '*', table: 'softwares', schema: 'public' }, 
        (payload: RealtimePostgresChangesPayload<Software>) => {
          if (payload.eventType === 'INSERT') {
            softwares.value.unshift(payload.new as Software)
          } else if (payload.eventType === 'UPDATE') {
            const index = softwares.value.findIndex(s => s.id === (payload.new as Software).id)
            if (index !== -1) softwares.value[index] = payload.new as Software
          } else if (payload.eventType === 'DELETE') {
            softwares.value = softwares.value.filter(s => s.id !== (payload.old as Software).id)
          }
        }
      )
      .subscribe()
  }

  // 更新状态
  async function updateStatus(id: string, status: Software['status']) {
    const { error } = await supabase
      .from('softwares')
      .update({ status })
      .eq('id', id)
    
    if (error) console.error('Update error:', error)
  }

  return {
    softwares,
    isLoading,
    fetchSoftwares,
    subscribeToChanges,
    updateStatus
  }
})
