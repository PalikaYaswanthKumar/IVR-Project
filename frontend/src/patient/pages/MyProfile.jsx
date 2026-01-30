import React, { useContext, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { toast } from 'react-toastify'
import { assets } from '../../assets/assets'
import { updateProfileApi } from '../../services/profile.service'

const MyProfile = () => {

  const { backendUrl, token, userData, loadUserProfileData } = useContext(AppContext)

  const [edit, setEdit] = useState(false)
  const [image, setImage] = useState(null)
  const [form, setForm] = useState(userData)

  if (!userData) return null

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleAddressChange = (key, value) => {
    setForm(prev => ({
      ...prev,
      address: { ...prev.address, [key]: value }
    }))
  }

  const saveProfile = async () => {
    try {
      const formData = new FormData()
      formData.append('name', form.name)
      formData.append('phone', form.phone)
      formData.append('gender', form.gender)
      formData.append('dob', form.dob)
      formData.append('address', JSON.stringify(form.address))
      image && formData.append('image', image)

      const { data } = await updateProfileApi(backendUrl, formData, token)

      if (data.success) {
        toast.success(data.message)
        await loadUserProfileData()
        setEdit(false)
        setImage(null)
      } else {
        toast.error(data.message)
      }

    } catch (err) {
      toast.error(err.message)
    }
  }

  return (
    <div className="max-w-lg pt-6 text-sm">

      {/* Profile Image */}
      <div className="mb-4">
        {edit ? (
          <label className="cursor-pointer">
            <img
              src={image ? URL.createObjectURL(image) : form.image}
              className="w-36 rounded opacity-80"
            />
            <img src={assets.upload_icon} className="w-8 -mt-8 ml-28" />
            <input hidden type="file" onChange={e => setImage(e.target.files[0])} />
          </label>
        ) : (
          <img src={form.image} className="w-36 rounded" />
        )}
      </div>

      {/* Name */}
      {edit ? (
        <input
          value={form.name}
          onChange={e => handleChange('name', e.target.value)}
          className="text-3xl font-medium bg-gray-50"
        />
      ) : (
        <h2 className="text-3xl font-medium">{form.name}</h2>
      )}

      <hr className="my-4" />

      {/* Contact Info */}
      <p className="font-medium underline text-gray-600">CONTACT INFORMATION</p>

      <div className="grid grid-cols-[1fr_3fr] gap-y-3 mt-3">
        <p>Email:</p>
        <p className="text-blue-600">{form.email}</p>

        <p>Phone:</p>
        {edit ? (
          <input
            value={form.phone}
            onChange={e => handleChange('phone', e.target.value)}
            className="bg-gray-50"
          />
        ) : (
          <p>{form.phone}</p>
        )}

        <p>Address:</p>
        {edit ? (
          <div>
            <input
              value={form.address.line1}
              onChange={e => handleAddressChange('line1', e.target.value)}
              className="bg-gray-50 w-full"
            />
            <input
              value={form.address.line2}
              onChange={e => handleAddressChange('line2', e.target.value)}
              className="bg-gray-50 w-full mt-1"
            />
          </div>
        ) : (
          <p>{form.address.line1}<br />{form.address.line2}</p>
        )}
      </div>

      {/* Basic Info */}
      <p className="font-medium underline mt-6 text-gray-600">BASIC INFORMATION</p>

      <div className="grid grid-cols-[1fr_3fr] gap-y-3 mt-3">
        <p>Gender:</p>
        {edit ? (
          <select
            value={form.gender}
            onChange={e => handleChange('gender', e.target.value)}
            className="bg-gray-50"
          >
            <option>Not Selected</option>
            <option>Male</option>
            <option>Female</option>
          </select>
        ) : (
          <p>{form.gender}</p>
        )}

        <p>DOB:</p>
        {edit ? (
          <input
            type="date"
            value={form.dob}
            onChange={e => handleChange('dob', e.target.value)}
            className="bg-gray-50"
          />
        ) : (
          <p>{form.dob}</p>
        )}
      </div>

      {/* Action */}
      <div className="mt-8">
        {edit ? (
          <button onClick={saveProfile} className="btn-primary">
            Save
          </button>
        ) : (
          <button onClick={() => setEdit(true)} className="btn-primary">
            Edit
          </button>
        )}
      </div>
    </div>
  )
}

export default MyProfile
