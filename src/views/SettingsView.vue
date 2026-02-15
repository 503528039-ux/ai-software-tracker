<script setup lang="ts">
import { ref } from 'vue'
import { Save, Key, Database, User } from 'lucide-vue-next'

const openaiKey = ref(localStorage.getItem('openai_api_key') || '')
const supabaseUrl = ref(localStorage.getItem('supabase_url') || '')
const supabaseKey = ref(localStorage.getItem('supabase_anon_key') || '')

const saveSettings = () => {
  localStorage.setItem('openai_api_key', openaiKey.value)
  localStorage.setItem('supabase_url', supabaseUrl.value)
  localStorage.setItem('supabase_anon_key', supabaseKey.value)
  alert('设置已保存')
}
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-8">
    <div>
      <h2 class="text-2xl font-bold text-gray-900">设置</h2>
      <p class="text-gray-500 text-sm">配置您的 API 密钥和数据库连接，实现多端同步。</p>
    </div>

    <div class="space-y-6">
      <!-- AI Config -->
      <section class="bg-white p-6 rounded-xl border shadow-sm space-y-4">
        <div class="flex items-center space-x-2 text-blue-600 mb-2">
          <Key :size="20" />
          <h3 class="font-bold">AI 分析配置</h3>
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium text-gray-700">OpenAI API Key</label>
          <input 
            v-model="openaiKey"
            type="password" 
            class="w-full p-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="sk-..."
          />
          <p class="text-xs text-gray-400">密钥仅保存在您的浏览器本地，不会上传到任何服务器。</p>
        </div>
      </section>

      <!-- Supabase Config -->
      <section class="bg-white p-6 rounded-xl border shadow-sm space-y-4">
        <div class="flex items-center space-x-2 text-green-600 mb-2">
          <Database :size="20" />
          <h3 class="font-bold">Supabase 同步配置</h3>
        </div>
        <div class="space-y-4">
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">Supabase URL</label>
            <input 
              v-model="supabaseUrl"
              type="text" 
              class="w-full p-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://xxx.supabase.co"
            />
          </div>
          <div class="space-y-2">
            <label class="text-sm font-medium text-gray-700">Anon Key</label>
            <input 
              v-model="supabaseKey"
              type="password" 
              class="w-full p-2.5 bg-gray-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="eyJhbG..."
            />
          </div>
        </div>
      </section>

      <button 
        @click="saveSettings"
        class="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
      >
        <Save :size="20" />
        <span>保存所有配置</span>
      </button>
    </div>
  </div>
</template>
