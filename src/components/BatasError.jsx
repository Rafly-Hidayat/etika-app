import { Component } from 'react'

// Satu-satunya komponen kelas di proyek: React belum menyediakan versi hook untuk error boundary.
/** @param {{ fallback: import('react').ReactNode, children: import('react').ReactNode }} props */
export default class BatasError extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Gagal menampilkan bagian halaman:', error, info.componentStack)
  }

  render() {
    return this.state.error ? this.props.fallback : this.props.children
  }
}
