<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
import { LayoutDashboard, Settings, PlusCircle } from 'lucide-vue-next'
</script>

<template>
  <div class="h-screen w-screen flex bg-[#F5F5F7] overflow-hidden">
    <!-- Sidebar for Desktop -->
    <aside class="hidden md:flex w-64 flex-col p-4 space-y-6">
      <div class="px-4 pt-2">
        <h1 class="text-xl font-bold tracking-tight text-gray-900 flex items-center space-x-2">
          <span class="w-8 h-8 bg-black text-white rounded-lg flex items-center justify-center text-sm">AI</span>
          <span>Tracker</span>
        </h1>
      </div>
      
      <nav class="flex-1 space-y-1">
        <RouterLink 
          to="/" 
          class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-white/50 transition-all duration-200" 
          active-class="bg-white text-black shadow-sm font-medium"
        >
          <PlusCircle :size="20" />
          <span>收集软件</span>
        </RouterLink>
        <RouterLink 
          to="/board" 
          class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-white/50 transition-all duration-200" 
          active-class="bg-white text-black shadow-sm font-medium"
        >
          <LayoutDashboard :size="20" />
          <span>任务看板</span>
        </RouterLink>
        <RouterLink 
          to="/settings" 
          class="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-white/50 transition-all duration-200" 
          active-class="bg-white text-black shadow-sm font-medium"
        >
          <Settings :size="20" />
          <span>设置</span>
        </RouterLink>
      </nav>

      <div class="px-4 pb-4">
        <div class="bg-white/40 rounded-xl p-4 text-xs text-gray-500">
          <p>已同步至云端</p>
          <p class="mt-1">v1.0.0</p>
        </div>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 flex flex-col h-full relative">
      <!-- Mobile Header -->
      <header class="h-14 flex items-center justify-center md:hidden bg-[#F5F5F7]/80 backdrop-blur-md sticky top-0 z-10">
        <h1 class="text-lg font-bold text-gray-900">AI Tracker</h1>
      </header>
      
      <div class="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth no-scrollbar">
        <div class="max-w-7xl mx-auto h-full">
          <RouterView v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </RouterView>
        </div>
      </div>

      <!-- Bottom Nav for Mobile -->
      <nav class="md:hidden fixed bottom-6 left-4 right-4 h-16 glass rounded-2xl flex items-center justify-around px-2 shadow-lg z-50">
        <RouterLink to="/" class="flex flex-col items-center justify-center w-16 h-full space-y-1 text-gray-400" active-class="text-[#0071E3]">
          <PlusCircle :size="24" stroke-width="2" />
        </RouterLink>
        <RouterLink to="/board" class="flex flex-col items-center justify-center w-16 h-full space-y-1 text-gray-400" active-class="text-[#0071E3]">
          <LayoutDashboard :size="24" stroke-width="2" />
        </RouterLink>
        <RouterLink to="/settings" class="flex flex-col items-center justify-center w-16 h-full space-y-1 text-gray-400" active-class="text-[#0071E3]">
          <Settings :size="24" stroke-width="2" />
        </RouterLink>
      </nav>
    </main>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
