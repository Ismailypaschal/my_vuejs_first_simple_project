import { defineStore } from "pinia";

export let useTeamStore = defineStore('team', {

    state: () => ({
            name: '',
            spots: 0,
            members: []
    }),
    // state: () => {
    //     return {
    //         name: '',
    //         spots: 0,
    //         members: []
    //     }
    // },

    actions: {
        async fill() {
         let r =  await import('@/team.json');

         this.$state = r.default;

        },

        grow(spots) {
            this.spots = spots;
        }
    },

    getters: {
        spotsRemaining() {
            return this.spots - this.members.length;
        }
    }
    // actions: {
    //     fill() {
    //         import('@/team.json').then(r => {
    //             // console.log(r.default);
    //             let data = r.default;

    //             // Option 1
    //             this.$state = r.default;

    //             // Option 2
    //             // this.name = data.name;
    //             // this.spots = data.spots;
    //             // this.members = data.members;

    //             // Option 3
    //             // this.$patch({
    //             //     name: data.name,
    //             //     spots: data.spots,
    //             //     members: data.members
    //             // });
                
    //         });
    //     }
    // }


});