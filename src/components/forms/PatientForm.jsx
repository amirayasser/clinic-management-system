import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import { format } from "date-fns"
import { addPatient } from "@/services/firebaseService"
import toast from "react-hot-toast"

export function PatientForm({onDialogClose, onPatientAdded}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "patient",
    location: "",
    picture: null,
    date: "",
    time: "",
    doctor: "",
    department: ""
  })
  const roles = [
    { label: "Doctor", value: "doctor" },
    { label: "Patient", value: "patient" },
  ]

  const departments = [
    { label: "Cardiology", value: "cardiology" },
    { label: "Neurology", value: "neurology" },
    { label: "Oncology", value: "oncology" },
    { label: "Pediatrics", value: "pediatrics" },
    { label: "Orthopedics", value: "orthopedics" },
    { label: "Dermatology", value: "dermatology" },
    { label: "Ophthalmology", value: "ophthalmology" },
    { label: "ENT", value: "ent" },
    { label: "Gynecology", value: "gynecology" },
    { label: "Urology", value: "urology" },
  ]


  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }


  const handleAddPatient = async (data) => {
    try {
      await addPatient(data);
      toast.success('Patient added successfully');
      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "patient",
        location: "",
        picture: null,
        date: "",
        time: "",
        doctor: "",
        department: ""
      });
      onPatientAdded?.();
      onDialogClose();

    } catch (err) {
      toast.error('Failed to add patient');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('formData', formData)
    handleAddPatient(formData)
  }
  
  return (
    <form className="w-full"
      onSubmit={handleSubmit}
    >
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-name">Name</FieldLabel>
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            id="form-name"
            type="text"
            placeholder="Evil Rabbit"
            required
          />
        </Field>


        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="form-phone">Phone</FieldLabel>
            <Input id="form-phone" name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel" placeholder="+1 (555) 123-4567"
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-email">Email</FieldLabel>
            <Input id="form-email" name="email"
              value={formData.email}
              onChange={handleChange}
              type="email" placeholder="john@example.com" />
          </Field>
          <Field>
            <FieldLabel htmlFor="form-location">Location</FieldLabel>
            <Input
              name="location"
              value={formData.location}
              onChange={handleChange}
              id="form-location"
              type="text"
              placeholder="ex: Cairo"
            />
          </Field>

          {/* <Field>
            <FieldLabel htmlFor="form-role">Role</FieldLabel>
            <Select required items={roles} defaultValue="patient"
              value={formData.role}
              onValueChange={(value) =>
                setFormData(prev => ({ ...prev, role: value }))
              }>
              <SelectTrigger id="form-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field> */}

          <Field>
            <FieldLabel htmlFor="form-department">Department</FieldLabel>
            <Select required items={departments}
              value={formData.department}
              onValueChange={(value) =>
                setFormData(prev => ({ ...prev, department: value }))
              }>
              <SelectTrigger id="form-department">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {departments.map((department) => (
                    <SelectItem key={department.value} value={department.value}>
                      {department.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </Field>

          <Field >
            <FieldLabel htmlFor="date-picker-simple">Date</FieldLabel>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  id="date-picker-simple"
                  className="justify-start font-normal"
                >
                  {formData.date ? format(formData.date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => setFormData(prev => ({ ...prev, date }))}
                  defaultMonth={formData.date}
                />
              </PopoverContent>
            </Popover>
          </Field>

          <Field>
            <FieldLabel htmlFor="time">Time</FieldLabel>
            <Input
              name="time"
              value={formData.time}
              onChange={handleChange}
              id="time"
              type="time"
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="picture">Picture</FieldLabel>
            <Input id="picture" name="picture" type="file"
              accept={'image/png'}
              onChange={handleChange} />
            <FieldDescription>Upload your picture.</FieldDescription>
          </Field>
        </div>
        <Field orientation="horizontal" className='w-full justify-center'>
          <Button type="button" variant="outline" className='w-[150px]'>
            Cancel
          </Button>
          <Button type="submit" className='w-[150px]'>Add</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
