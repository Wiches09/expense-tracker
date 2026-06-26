<script setup></script>

<template>
  <nav class="bg-white shadow-md border-b border-gray-200 mb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16 items-center">
        <div class="flex-shrink-0 flex items-center">
          <span class="font-bold text-2xl text-teal-600 font-mono tracking-tight">
            ExpenseTracker
          </span>
        </div>
         <div class="flex items-center space-x-2">
    <RouterLink 
            to="/" 
            class="text-gray-600 hover:text-teal-600 hover:bg-teal-50 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
            active-class="bg-teal-50 text-teal-700"
          >
            Dashboard
          </RouterLink>
    <RouterLink 
            to="/add-expense" 
            class="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 shadow-sm ml-2"
            active-class="ring-2 ring-teal-500 ring-offset-2"
          >
            + Add Expense
          </RouterLink>
        </div>
      </div>
    </div>
  </nav>
  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <RouterView />
  </main>
</template>

<style scoped></style>
