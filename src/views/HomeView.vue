<script setup lang="ts">
import { ref } from 'vue'
import { Sparkles, Link as LinkIcon, Send } from 'lucide-vue-next'

const inputContent = ref('')
const isAnalyzing = ref(false)

const handleAnalyze = () => {
  if (!inputContent.value) return
  isAnalyzing.value = true
  // TODO: Implement AI analysis logic
  console.log('Analyzing:', inputContent.value)
  setTimeout(() => {
    isAnalyzing.value = false
    alert('AI 分析功能开发中...')
  }, 1500)
}
</script>

<template>
  <div class="max-w-2xl mx-auto space-y-8">
    <div class="text-center space-y-2">
      <h2 class="text-3xl font-bold text-gray-900">发现新 AI 软件？</h2>
      <p class="text-gray-500">粘贴小红书、B站、YouTube 链接或直接输入描述，AI 自动为您提取信息。</p>
    </div>

    <div class="bg-white p-6 rounded-2xl shadow-sm border space-y-4">
      <div class="relative">
        <textarea
          v-model="inputContent"
          rows="4"
          class="w-full p-4 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 resize-none text-gray-700"
          placeholder="在此粘贴链接或软件描述..."
        ></textarea>
        <div class="absolute bottom-3 right-3 flex space-x-2">
          <button 
            @click="handleAnalyze"
            :disabled="isAnalyzing || !inputContent"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium flex items-center space-x-2 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            <Sparkles v-if="!isAnalyzing" :size="18" />
            <div v-else class="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
            <span>{{ isAnalyzing ? '分析中...' : 'AI 提取' }}</span>
          </button>
        </div>
      </div>

      <div class="flex items-center justify-center space-x-8 text-gray-400 py-2">
        <div class="flex items-center space-x-1">
          <LinkIcon :size="16" />
          <span class="text-sm">支持链接解析</span>
        </div>
        <div class="flex items-center space-x-1">
          <Send :size="16" />
          <span class="text-sm">支持文本提取</span>
        </div>
      </div>
    </div>

    <!-- Recent Activity / Tips -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="p-4 bg-blue-50 rounded-xl border border-blue-100">
        <h3 class="font-semibold text-blue-800 mb-1">💡 小贴士</h3>
        <p class="text-sm text-blue-600">您可以直接粘贴视频分享文案，AI 会自动识别其中的软件名称和功能。</p>
      </div>
      <div class="p-4 bg-purple-50 rounded-xl border border-purple-100">
        <h3 class="font-semibold text-purple-800 mb-1">🚀 快速开始</h3>
        <p class="text-sm text-purple-600">提取成功后，软件会自动进入“待办”看板，方便您后续试用。</p>
      </div>
    </div>
  </div>
</template>
