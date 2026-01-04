<template>
  <div style="padding: 20px; max-width: 1000px; margin: 0 auto;">
    <h1>User Management</h1>
    <div style="margin: 20px 0;">
      <router-link to="/add-user" style="padding: 10px 20px; background: #007bff; color: white; margin-right: 10px; text-decoration: none; border-radius: 4px;">Add New User</router-link>
      <button @click="loadUsers" style="padding: 10px 20px; background: #6c757d; color: white; border: none; border-radius: 4px; cursor: pointer;">Refresh</button>
    </div>
    <div v-if="loading">Loading...</div>
    <div v-if="error" style="background: #f8d7da; color: #721c24; padding: 10px; border-radius: 4px;">{{ error }}</div>
    <div v-if="!loading && users.length > 0">
      <p>Total: {{ users.length }}</p>
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="background: #007bff; color: white;">
          <th style="border: 1px solid #ddd; padding: 10px;">ID</th>
          <th style="border: 1px solid #ddd; padding: 10px;">Username</th>
          <th style="border: 1px solid #ddd; padding: 10px;">Email</th>
          <th style="border: 1px solid #ddd; padding: 10px;">Actions</th>
        </tr>
        <tr v-for="user in users" :key="user.id" style="border: 1px solid #ddd;">
          <td style="border: 1px solid #ddd; padding: 10px;">{{ user.id }}</td>
          <td style="border: 1px solid #ddd; padding: 10px;">{{ user.username }}</td>
          <td style="border: 1px solid #ddd; padding: 10px;">{{ user.email }}</td>
          <td style="border: 1px solid #ddd; padding: 10px;">
            <router-link :to="`/user/${user.id}`" style="background: #17a2b8; color: white; padding: 5px 10px; margin-right: 5px; text-decoration: none; border-radius: 3px;">View</router-link>
            <router-link :to="`/edit-user/${user.id}`" style="background: #ffc107; color: black; padding: 5px 10px; margin-right: 5px; text-decoration: none; border-radius: 3px;">Edit</router-link>
            <button @click="deleteUser(user.id)" style="background: #dc3545; color: white; padding: 5px 10px; border: none; border-radius: 3px; cursor: pointer;">Delete</button>
          </td>
        </tr>
      </table>
    </div>
  </div>
</template>

<script>
import api from '@/services/api'
export default {
  name: 'UserList',
  data() { return { users: [], loading: true, error: null } },
  created() { this.loadUsers() },
  methods: {
    loadUsers() {
      this.loading = true
      this.error = null
      api.getAllUsers().then(response => {
        if (response.data.success) this.users = response.data.data
      }).catch(error => {
        this.error = 'Error: ' + error.message
      }).finally(() => { this.loading = false })
    },
    deleteUser(id) {
      if (confirm('Delete this user?')) {
        api.deleteUser(id).then(() => { this.loadUsers() }).catch(error => { alert('Error: ' + error.message) })
      }
    }
  }
}
</script>
// User List Component
