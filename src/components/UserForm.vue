<template>
  <div style="padding: 20px; max-width: 600px; margin: 0 auto;">
    <h1>{{ isEdit ? 'Edit User' : 'Add New User' }}</h1>
    <div v-if="error" style="background: #f8d7da; color: #721c24; padding: 10px; border-radius: 4px; margin-bottom: 20px;">{{ error }}</div>
    <form @submit.prevent="submit" style="background: white; padding: 20px; border-radius: 4px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
      <div style="margin-bottom: 20px;">
        <label style="display: block; font-weight: bold; margin-bottom: 5px;">Username:</label>
        <input v-model="form.username" type="text" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box;">
      </div>
      <div style="margin-bottom: 20px;">
        <label style="display: block; font-weight: bold; margin-bottom: 5px;">Password:</label>
        <input v-model="form.password" type="password" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box;">
      </div>
      <div style="margin-bottom: 20px;">
        <label style="display: block; font-weight: bold; margin-bottom: 5px;">Email:</label>
        <input v-model="form.email" type="email" required style="width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box;">
      </div>
      <div>
        <button type="submit" :disabled="loading" style="padding: 10px 20px; background: #007bff; color: white; margin-right: 10px; border: none; border-radius: 4px; cursor: pointer;">{{ loading ? 'Saving...' : (isEdit ? 'Update' : 'Add User') }}</button>
        <router-link to="/users" style="padding: 10px 20px; background: #6c757d; color: white; text-decoration: none; border-radius: 4px;">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script>
import api from '@/services/api'
export default {
  name: 'UserForm',
  data() { return { form: { username: '', password: '', email: '' }, loading: false, error: null } },
  computed: { isEdit() { return !!this.$route.params.id } },
  created() {
    if (this.isEdit) {
      const id = this.$route.params.id
      api.getUserById(id).then(response => {
        if (response.data.success) this.form = response.data.data
      }).catch(error => { this.error = 'Error: ' + error.message })
    }
  },
  methods: {
    submit() {
      this.loading = true
      this.error = null
      const request = this.isEdit ? api.updateUser(this.$route.params.id, this.form) : api.createUser(this.form)
      request.then(() => {
        this.$router.push('/users')
      }).catch(error => {
        this.error = 'Error: ' + error.message
      }).finally(() => { this.loading = false })
    }
  }
}
</script>
