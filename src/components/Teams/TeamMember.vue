<script setup>
defineProps({
    name: String,
    email: String,
    status: String,
})
</script>

<template>
    <tr class="bg-gray-100 text-black">
        <td class="text-xl font-medium px-6 py-4">
            <img :src="`https://i.pravatar.cc/50?u=${email}`" alt="" class="rounded-xl inline-block mr-3 align-middle" /> {{ name }}
        </td>
        <td class="text-gray-500 px-6 py-4">{{ email }}</td>

        <td class="px-6 py-4">
            <button class="text-green-400 text-xl">
                {{ status }}
            </button>
        </td>
    </tr>
</template>
