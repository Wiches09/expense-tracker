<script setup>
import { ref } from 'vue'

const props = defineProps({
    expense: Object
})
</script>

<template>
  <div class="mx-20">
    <table class="table-fixed w-full">
      <tr>
        <td class="expense-cell">{{ expense.date ? new Date(expense.date).toLocaleDateString() : 'No Date' }}</td>
        <td class="expense-cell">{{ expense.category }}</td>
        <td class="expense-cell">{{ expense.amount }}</td>
        <td class="expense-cell">{{ expense.description }}</td>
        <!-- <td>{{ expense.payment_method }}</td> -->
      </tr>
    </table>
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.expense-cell {
  @apply bg-slate-100 p-4 border border-slate-300 m-2 rounded-lg
}
</style>