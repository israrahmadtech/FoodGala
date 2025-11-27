import toast from 'react-hot-toast';
import Button from '../Button/Button'
import './Booking.css'
import { supabase } from '../../supabase-client';

function Booking() {
    const handleBooking = async (e) => {
        e.preventDefault();

        const form = e.target;

        const { name, phone, persons, date, time, message } = form;

        const newBooking = {
            name: name.value,
            phone: phone.value,
            persons: persons.value,
            date: date.value,
            time: time.value,
            message: message.value || null
        };

        // Insert into Supabase
        const { data, error } = await supabase
            .from("bookings")
            .insert(newBooking);

        if (error) {
            console.error(error);
            toast.error("Booking failed: " + error.message);
            return;
        }

        // Success
        toast.success("Booked successfully!");
        form.reset();
    };

    return (
        <section id="booking" className='container py-15'>
            <div className='text-center'>
                <div className='flex items-center justify-center pb-1'>
                    <div className='w-10 h-[3px] bg-green me-2'></div>
                    <span className='text-light text-2xl font-semibold'>Reservation</span>
                </div>
                <h2 className="text-5xl font-bold text-white mt-4 leading-tight" style={{ textShadow: '0 0 5px #000' }}>
                    Book a Table
                </h2>
            </div>

            <form onSubmit={handleBooking} className='mt-10 max-w-[800px] mx-auto'>
                <div className="input-group flex gap-5 mb-4">
                    <input
                        name="name"
                        type="text"
                        className='border w-full border-green text-md p-4 outline-0 rounded-xl placeholder:text-gray-200 focus:border-green-500'
                        placeholder='Your Name'
                        required
                    />
                    <input
                        name="phone"
                        type="tel"
                        className='border w-full border-green text-md p-4 outline-0 rounded-xl placeholder:text-gray-200 focus:border-green-500'
                        placeholder='Phone Number'
                        required
                    />
                </div>

                <div className="input-group flex gap-5 mb-4">
                    <select
                        name="persons"
                        className='w-full border border-green text-md p-4 outline-0 rounded-xl focus:border-green-500'
                    >
                        <option value="1" className='text-black'>1 Person</option>
                        <option value="2" className='text-black'>2 Persons</option>
                        <option value="3" className='text-black'>3 Persons</option>
                        <option value="4" className='text-black'>4 Persons</option>
                        <option value="5" className='text-black'>5 Persons</option>
                        <option value="More persons" className='text-black'>More Persons</option>
                    </select>

                    <input
                        name="date"
                        type="date"
                        className='w-full border border-green text-md p-4 outline-0 rounded-xl focus:border-green-500'
                        required
                    />

                    <input
                        name="time"
                        type="time"
                        defaultValue="12:00"
                        className='w-full border border-green text-md p-4 outline-0 rounded-xl focus:border-green-500'
                        required
                    />
                </div>

                <textarea
                    name="message"
                    rows='5'
                    className='resize-none placeholder:text-gray-200 mb-4 w-full border border-green text-md p-4 outline-0 rounded-xl focus:border-green-500'
                    placeholder='Special Message'
                ></textarea>

                <div className="text-center">
                    <Button styles={{ bg: 'bg-white', border: '', color: 'text-black' }}>
                        Book Now
                    </Button>
                </div>
            </form>
        </section>
    )
}

export default Booking