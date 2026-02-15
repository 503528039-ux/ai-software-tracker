<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { MoreVertical, Plus, Loader2 } from 'lucide-vue-next'
import { useSoftwareStore } from '../stores/software'

const softwareStore = useSoftwareStore()

const columns = [
  { id: 'todo', title: '待办', color: 'bg-gray-100/50' },
  { id: 'in_progress', title: '试用中', color: 'bg-blue-50/50' },
  { id: 'done', title: '已完成', color: 'bg-green-50/50' }
]

const getSoftwaresByStatus = (status: string) => {
  return softwareStore.softwares.filter(s => s.status === status)
}

onMounted(() => {
  softwareStore.fetchSoftwares()
  softwareStore.subscribeToChanges()
})
</script>

<template>
  <div class="h-full flex flex-col space-y-8">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-3xl font-bold tracking-tight text-gray-900">任务看板</h2>
        <p class="text-gray-500 mt-1">管理您收集到的 AI 软件试用进度。</p>
      </div>
      <button class="bg-black text-white px-5 py-2.5 rounded-xl font-medium flex items-center space-x-2 hover:opacity-80 transition-all apple-shadow">
        <Plus :size="18" />
        <span>手动添加</span>
      </button>
    </div>

    <div v-if="softwareStore.isLoading" class="flex-1 flex items-center justify-center">
      <Loader2 class="animate-spin text-gray-400" :size="32" />
    </div>

    <div v-else class="flex-1 flex space-x-6 overflow-x-auto pb-8 no-scrollbar">
      <div 
        v-for="column in columns" 
        :key="column.id"
        class="flex-shrink-0 w-[350px] flex flex-col space-y-4"
      >
        <div class="flex items-center justify-between px-2">
          <div class="flex items-center space-x-2">
            <span class="font-bold text-gray-900 text-lg">{{ column.title }}</span>
            <span class="bg-white/80 backdrop-blur-sm text-gray-500 text-xs font-bold px-2.5 py-1 rounded-full apple-shadow">
              {{ getSoftwaresByStatus(column.id).length }}
            </span>
          </div>
        </div>

        <div 
          :class="['flex-1 rounded-3xl p-4 space-y-4 min-h-[500px] border border-white/40', column.color]"
        >
          <div 
            v-for="item in getSoftwaresByStatus(column.id)" 
            :key="item.id"
            class="bg-white p-5 rounded-2xl apple-shadow apple-shadow-hover transition-all cursor-pointer group border border-transparent"
          >
            <div class="flex justify-between items-start mb-2">
              <h4 class="font-bold text-gray-900 text-base">{{ item.name }}</h4>
              <button class="text-gray-300 group-hover:text-gray-500 transition-colors">
                <MoreVertical :size="16" />
              </button>
            </div>
            <p class="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">{{ item.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span 
                v-for="tag in item.tags" 
                :key="tag"
                class="text-[11px] font-medium px-2.5 py-1 bg-[#F5F5F7] text-gray-600 rounded-lg"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          
          <button class="w-full py-4 border-2 border-dashed border-gray-200 rounded-2xl text-gray-400 text-sm font-medium hover:border-gray-300 hover:text-gray-500 transition-all bg-white/20">
            + 添加卡片
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
