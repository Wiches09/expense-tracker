<script setup>
import { ref, onMounted } from 'vue'
import ExpenseRecord from '@/components/ExpenseRecord.vue';

const allExpenses = ref([])

const fetchExpenses = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/expenses')
    allExpenses.value = await response.json()
  } catch (error) {
    console.error('Error fetching expenses:', error)
  }
}

onMounted(async () => {
    await fetchExpenses()
})
</script>

<template>
  <div>
    <h1 class="text-4xl mb-4 mt-6 mx-20 font-bold font-mono ">Your Expenses</h1>
      <div class="mx-20">
    <table class="table-fixed w-full">
      <tr>
        <td class="heading-cell">Date</td>
        <td class="heading-cell">Category</td>
        <td class="heading-cell">Amount</td>
        <td class="heading-cell">Description</td>
        <!-- <td>{{ expense.payment_method }}</td> -->
      </tr>
    </table>
  </div>
    <ExpenseRecord v-for="item in allExpenses" :key="item._id" :expense="item"/>
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.heading-cell {
    @apply bg-teal-500 border border-slate-400 text-sm text-white font-bold py-2.5 px-5
}
</style>