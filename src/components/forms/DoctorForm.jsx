import React from 'react'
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
import toast from "react-hot-toast"
import { addDoctor } from '@/services/firebaseService'
import { InputGroup, InputGroupTextarea } from '../ui/input-group'

const DoctorForm = ({ onDialogClose, onDoctorAdded }) => {
    const initialSchedule = {
        Saturday: { active: false, startTime: '09:00', endTime: '17:00' },
        Sunday: { active: false, startTime: '09:00', endTime: '17:00' },
        Monday: { active: false, startTime: '09:00', endTime: '17:00' },
        Tuesday: { active: false, startTime: '09:00', endTime: '17:00' },
        Wednesday: { active: false, startTime: '09:00', endTime: '17:00' },
        Thursday: { active: false, startTime: '09:00', endTime: '17:00' },
        Friday: { active: false, startTime: '09:00', endTime: '17:00' },
    };

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        location: '',
        gender: '',
        picture: '',
        bio: '',
        department: '',
        schedule: initialSchedule
    });

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, picture: reader.result }));
            };
            reader.readAsDataURL(file);
        } else {
            setFormData(prev => ({ ...prev, picture: '' }));
        }
    };

    const handleScheduleChange = (day, field, value) => {
        setFormData(prev => ({
            ...prev,
            schedule: {
                ...prev.schedule,
                [day]: {
                    ...prev.schedule[day],
                    [field]: value
                }
            }
        }));
    };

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

    const handleAddDoctor = async (data) => {
        try {
            await addDoctor(data);
            toast.success('Doctor added successfully');
            setFormData({
                name: '',
                phone: '',
                email: '',
                location: '',
                gender: '',
                department: '',
                picture: '',
                bio:'',
                schedule: initialSchedule
            });
            onDoctorAdded?.();
            onDialogClose();
        } catch {
            toast.error('Failed to add doctor');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleAddDoctor(formData);
    };

    return (
        <form className="w-full"
            onSubmit={handleSubmit}
        >
            <FieldGroup>
                <div className="grid grid-cols-2 gap-4 mb-0">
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
                        <FieldLabel htmlFor="form-gender">Gender</FieldLabel>
                        <Select required
                            value={formData.gender}
                            onValueChange={(value) =>
                                setFormData(prev => ({ ...prev, gender: value }))
                            }>
                            <SelectTrigger id="form-gender">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    {['Male', 'Female'].map((gender) => (
                                        <SelectItem key={gender} value={gender}>
                                            {gender}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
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

                    <div className="col-span-2 mt-2">
                        <FieldLabel className="mb-3 block text-sm font-medium">Working Hours</FieldLabel>
                        <div className="space-y-3 p-4 border rounded-md">
                            {Object.entries(formData.schedule).map(([day, times]) => (
                                <div key={day} className="flex items-center gap-4">
                                    <div className="w-32 flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id={`day-${day}`}
                                            checked={times.active}
                                            onChange={(e) => handleScheduleChange(day, 'active', e.target.checked)}
                                            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                        />
                                        <label htmlFor={`day-${day}`} className="text-sm font-medium leading-none cursor-pointer">
                                            {day}
                                        </label>
                                    </div>
                                    {times.active && (
                                        <div className="flex items-center gap-2 animate-in fade-in zoom-in duration-200">
                                            <Input
                                                type="time"
                                                value={times.startTime}
                                                onChange={(e) => handleScheduleChange(day, 'startTime', e.target.value)}
                                                className="w-[120px]"
                                            />
                                            <span className="text-sm text-muted-foreground">to</span>
                                            <Input
                                                type="time"
                                                value={times.endTime}
                                                onChange={(e) => handleScheduleChange(day, 'endTime', e.target.value)}
                                                className="w-[120px]"
                                            />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <Field>
                        <FieldLabel htmlFor="picture">Picture</FieldLabel>
                        <Input id="picture" name="picture" type="file"
                            accept={'image/png, image/jpeg, image/jpg'}
                            onChange={handleFileChange} />
                        <FieldDescription>Upload your picture.</FieldDescription>
                    </Field>
                </div>
                <Field>
                    <FieldLabel htmlFor="bio">bio</FieldLabel>
                    <InputGroup>
                        <InputGroupTextarea
                            name='bio'
                            id="textarea-code-32"
                            placeholder="Bio"
                            className="min-h-[50px]"
                            value={formData.bio}
                            onChange={handleChange}
                        />
                    </InputGroup>
                </Field>
                <Field orientation="horizontal" className='w-full justify-center'>
                    <Button type="button" variant="outline" className='w-[150px]'>
                        Cancel
                    </Button>
                    <Button type="submit" className='w-[150px]'>Add</Button>
                </Field>
            </FieldGroup>

        </form >
    )
}

export default DoctorForm