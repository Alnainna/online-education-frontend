<template>
  <div class="home" style="padding: 40px; text-align: center;">
    <h1>Online Education Platform</h1>
    <div v-if="backendHealthy" style="background: #d4edda; color: #155724; padding: 15px; border-radius: 4px; margin: 20px 0;">
      ✓ Backend is Running
    </div>
    <div v-else style="background: #f8d7da; color: #721c24; padding: 15px; border-radius: 4px; margin: 20px 0;">
      ✗ Backend is NOT Running
    </div>
    <div style="margin-top: 30px;">
      <router-link to="/users" style="margin: 10px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 4px;">View All Users</router-link>
      <router-link to="/add-user" style="margin: 10px; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 4px;">Add New User</router-link>
    </div>
  </div>
</template>

<script>
import api from '@/services/api'
export default {
  name: 'Home',
  data() { return { backendHealthy: false } },
  created() {
    api.healthCheck().then(() => { this.backendHealthy = true }).catch(() => { this.backendHealthy = false })
  }
}
</script>
