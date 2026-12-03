<!------------------------------------------------------------
    JAVASCRIPT
------------------------------------------------------------->

<script setup>
    const properties = defineProps(["message"]);
</script>

<!------------------------------------------------------------
    HTML
------------------------------------------------------------->

<template>
    <p class="no-data-found">{{ properties.message }}</p>
</template>

<!------------------------------------------------------------
    CSS
------------------------------------------------------------->

<style scoped>
    .no-data-found::before {
        content: ' ';
        
        max-width: 300px;
        width: 50%;
        height: auto;
        aspect-ratio: 1 / 1;
        
        display: block;
        
        margin-left: auto;
        margin-right: auto;
        
        background-image: url('/no_data_found.png');
        background-size: contain;
        background-repeat: no-repeat;
    }

    .no-data-found {
        text-align: center;
        font-size: 2rem;

        width: 100%;

    }
    
    @media (min-width: 768px) {
        .no-data-found {
            text-align: center;
            font-size: 3rem;
            
            width: 100%;
        }
        
        .no-data-found::before {
            display: inline-block;
            vertical-align: middle;
        }
    }
</style>