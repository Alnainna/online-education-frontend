<template>
  <div style="padding: 20px; max-width: 600px; margin: 0 auto;">
    <h1>User Details</h1>
    <div v-if="loading">Loading...</div>
    <div v-if="error" style="background: #f8d7da; color: #721c24; padding: 10px; border-radius: 4px;">{{ error }}</div>
    <div v-if="!loading && user" style="background: white; padding: 20px; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <div style="padding: 10px 0; border-bottom: 1px solid #ddd;"><strong>ID:</strong> {{ user.id }}</div>
      <div style="padding: 10px 0; border-bottom: 1px solid #ddd;"><strong>Username:</strong> {{ user.username }}</div>
      <div style="padding: 10px 0; border-bottom: 1px solid #ddd;"><strong>Email:</strong> {{ user.email }}</div>
      <div style="margin-top: 20px;">
        <router-link :to="`/edit-user/${user.id}`" style="padding: 10px 20px; background: #ffc107; color: black; margin-right: 10px; text-decoration: none; border-radius: 4px;">Edit</router-link>
        <button @click="deleteUser" style="padding: 10px 20px; background: #dc3545; color: white; margin-right: 10px; border: none; border-radius: 4px; cursor: pointer;">Delete</button>
        <router-link to="/users" style="padding: 10px 20px; background: #6c757d; color: white; text-decoration: none; border-radius: 4px;">Back</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/services/api'
export default {
  name: 'UserDetail',
  data() { return { user: null, loading: true, error: null } },
  created() {
    const id = this.$route.params.id
    api.getUserById(id).then(response => {
      if (response.data.success) this.user = response.data.data
    }).catch(error => {
      this.error = 'Error: ' + error.message
    }).finally(() => { this.loading = false })
  },
  methods: {
    deleteUser() {
      if (confirm('Delete this user?')) {
        api.deleteUser(this.user.id).then(() => { this.$router.push('/users') }).catch(error => { alert('Error: ' + error.message) })
      }
    }
  }
}
</script>
