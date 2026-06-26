<script setup>
import { ref } from 'vue'

const today = new Date()

const formattedDate = today.getDate() + "/" + (today.getMonth() + 1) + "/" + today.getFullYear()

const description = ref('')
const amount = ref('')
const category = ref('')
const date = ref(formattedDate)

const message = ref('')

const addExpense = async () => {
  try {
    const [day, month, year] = date.value.split("/")
    const backendDate = `${year}-${month}-${day}`

    // validate date
    const selectedDate = new Date(backendDate)
    if (selectedDate > today) {
      message.value = 'You cannot pay for future you!'
      return
    }

    // validate amount    
    if (amount.value <= 0) {
      message.value = 'Amount must be greater than 0'
      return
    }

    // validate category
    if (!category.value) {
      message.value = 'Category cannot be empty'
      return
    }

    // validate description
    if (!description.value) {
      message.value = 'Description cannot be empty'
      return
    }

    const response = await fetch('http://localhost:5000/api/expenses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      description: description.value,
      amount: amount.value,
      category: category.value,
      date: backendDate
    })
  })
  message.value = (await response.json()).message
  } catch (error) {
    message.value = error
  }
}
</script>

<template>
  <div>
    <h1 class="mx-20 my-4 text-4xl font-bold font-mono">add expense</h1>
    <div class="bg-teal-100 p-4 rounded-lg">
      <form @submit.prevent="addExpense">
        <input type="text" v-model="description" placeholder="Description" class="form-input">
        <input type="number" v-model="amount" placeholder="Amount" class="form-input">
        <input type="text" v-model="category" placeholder="Category" class="form-input">
        <input type="text" v-model="date" placeholder="Date" class="form-input">
        <button type="submit" class="form-button">Add Expense</button>
      </form>

      <p v-if="message">
        {{ message }}
      </p>
    </div>
  </div>
</template>

<style scoped>
@reference "tailwindcss";

.form-input {
  @apply border border-gray-300 rounded-lg p-2 m-2 bg-slate-100
}

.form-button {
  @apply bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-200 shadow-sm ml-2
}

</style>