'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'

type ProfileForm = {
  nom: string
  prenom: string
  email: string
  password?: string
  age: number
  gender: string
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [successMessage, setSuccessMessage] = useState('')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileForm>()

  // ✅ Mock submit handler
  const onSubmit = async (data: ProfileForm) => {
    setSuccessMessage('')
    console.log('Mock update with data:', data)
    await new Promise((res) => setTimeout(res, 500)) // simulate delay
    setSuccessMessage('✅ Profile has been updated successfully!')
  }

  // ✅ Mock profile loading
  useEffect(() => {
    const fetchMockProfile = async () => {
      setLoading(true)
      await new Promise((res) => setTimeout(res, 800)) // simulate loading delay

      // fake data for UI
      const fakeData = {
        nom: 'Doe',
        prenom: 'John',
        email: 'john.doe@example.com',
        age: 25,
        gender: 'Male',
      }

      setValue('nom', fakeData.nom)
      setValue('prenom', fakeData.prenom)
      setValue('email', fakeData.email)
      setValue('age', fakeData.age)
      setValue('gender', fakeData.gender)

      setLoading(false)
    }

    fetchMockProfile()
  }, [setValue])

  return (
    <div className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>

      {loading ? (
        <p className="text-yellow-400 animate-pulse">Loading profile...</p>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="nom" className="block text-sm font-medium mb-1">Nom</label>
            <Input id="nom" {...register('nom', { required: true })} />
            {errors.nom && <p className="text-sm text-red-500">Required</p>}
          </div>

          <div>
            <label htmlFor="prenom" className="block text-sm font-medium mb-1">Prénom</label>
            <Input id="prenom" {...register('prenom', { required: true })} />
            {errors.prenom && <p className="text-sm text-red-500">Required</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
            <Input id="email" type="email" {...register('email', { required: true })} />
            {errors.email && <p className="text-sm text-red-500">Required</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-1">
              New Password (optional)
            </label>
            <Input id="password" type="password" {...register('password')} />
          </div>

          <div>
            <label htmlFor="age" className="block text-sm font-medium mb-1">Age</label>
            <Input id="age" type="number" {...register('age', { required: true, min: 0 })} />
            {errors.age && <p className="text-sm text-red-500">Invalid age</p>}
          </div>

          <div>
            <label htmlFor="gender" className="block text-sm font-medium mb-1">Gender</label>
            <select
              id="gender"
              className="w-full border rounded p-2"
              {...register('gender', { required: true })}
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            {errors.gender && <p className="text-sm text-red-500">Required</p>}
          </div>

          <Button
            type="submit"
            className="w-full text-white hover:bg-yellow-400 hover:text-black font-black transition-colors duration-200"
          >
            Update Profile
          </Button>

          {successMessage && (
            <p className="text-green-600 font-medium text-center pt-2">
              {successMessage}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
