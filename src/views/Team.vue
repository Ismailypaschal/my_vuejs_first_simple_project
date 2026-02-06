<script setup>
import TeamHeader from '@/components/Teams/TeamHeader.vue';
import TeamFooter from '@/components/Teams/TeamFooter.vue';
import TeamTable from '@/components/Teams/TeamTable.vue';
import { useTeamStore } from '@/stores/TeamStore';
// import team from "@/team.json"

let team = useTeamStore();

team.fill();

setTimeout(() => {
    team.grow(25);
}, 3000);

</script>


<template>
    <TeamHeader />

    <div class="place-self-center flex flex-col gap-y-3">
        <TeamTable />
    </div>
        
    <TeamFooter />

</template>