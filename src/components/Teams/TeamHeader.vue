<script setup>
import { useTeamStore } from '@/stores/TeamStore';

let team = useTeamStore();
</script>

<template>
    <header class=" flex justify-between">
        <div>
            <button class="bg-green-500 hover-bg-green-600 text-white px-4 py-3 rounded disabled:bg-gray-400"
             :disabled="team.members.length === team.spots">Add Member ({{ team.spotsRemaining }} Spots left)</button>
        </div>
        <div>
            <h3 class="inline-flex  items-center text-white text-3xl relative">
                <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSIjZjBmMjVjIiBkPSJNMTIgMkExMCAxMCAwIDAgMCAyIDEyYTEwIDEwIDAgMCAwIDEwIDEwYTEwIDEwIDAgMCAwIDEwLTEwQTEwIDEwIDAgMCAwIDEyIDJNNyA5LjVDNyA4LjcgNy43IDggOC41IDhzMS41LjcgMS41IDEuNVM5LjMgMTEgOC41IDExUzcgMTAuMyA3IDkuNW01IDcuNzNjLTEuNzUgMC0zLjI5LS43My00LjE5LTEuODFMOS4yMyAxNGMuNDUuNzIgMS41MiAxLjIzIDIuNzcgMS4yM3MyLjMyLS41MSAyLjc3LTEuMjNsMS40MiAxLjQyYy0uOSAxLjA4LTIuNDQgMS44MS00LjE5IDEuODFNMTUuNSAxMWMtLjggMC0xLjUtLjctMS41LTEuNVMxNC43IDggMTUuNSA4czEuNS43IDEuNSAxLjVzLS43IDEuNS0xLjUgMS41Ii8+PC9zdmc+" class="mr-2" alt=""> 
                {{ team.name }} Team
                <div class="bg-green-400 w-5 text-xs text-white rounded-full flex justify-center items-center absolute -right-4 -top-2">{{ team.spots }}</div>
            </h3>
        </div>
    </header>
</template>