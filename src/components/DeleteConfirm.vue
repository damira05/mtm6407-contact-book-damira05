<template>
  <div>
    <p>Are you sure?</p>
    <button @click="$emit('confirm')">Yes</button>
    <button @click="$emit('cancel')">No</button>
  </div>
</template>

<script>
export default {
  name: 'DeleteConfirm'
}
</script>
