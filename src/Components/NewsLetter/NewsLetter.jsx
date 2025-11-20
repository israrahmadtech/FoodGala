import Button from '../Button/Button'
import newsLetterImg from '../../assets/newsletter2.jpg'
import './NewsLetter.css'
import { useState } from 'react'
import toast from 'react-hot-toast';

function NewsLetter() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim()) {
            alert("Please enter email!");
            return;
        }

        // --- get old data
        const savedSubscribers = JSON.parse(localStorage.getItem("subscribers")) || [];

        // --- new subscriber object
        const newSubscriber = {
            id: Date.now(),
            email
        };
        savedSubscribers.unshift(newSubscriber)

        // --- save in localStorage
        localStorage.setItem("subscribers", JSON.stringify(savedSubscribers));

        toast.success("Subscribed Successfully!");
        setEmail("");
    };

    return (
        <section id='news-letter' className='container overflow-hidden'>
            <div className="bg-white rounded-4xl h-[500px] my-10 flex justify-between items-center overflow-hidden">
                <div className="content w-full text-black ps-10 relative z-[10]">
                    <h2 className='text-5xl font-bold relative z-1'>Subscribe our newsletter</h2>
                    <p className='my-5 max-w-[500px] text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

                    {/* 👇 Add handleSubmit here */}
                    <form onSubmit={handleSubmit} className='flex gap-5 mt-25'>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-[50%] min-w-60 border border-green text-md p-3 outline-0 rounded-full focus:border-green-500'
                            placeholder='Enter your email'
                        />
                        <Button styles={{ bg: 'bg-green', color: 'text-white' }}>
                            Subscribe
                        </Button>
                    </form>
                </div>

                <div className="image w-full">
                    <img src={newsLetterImg} className='relative h-full w-full object-cover z-[0] scale-150' alt="" />
                </div>
            </div>
        </section>
    )
}

export default NewsLetter
