import Button from '../Button/Button'
import newsLetterImg from '../../assets/newsletter2.jpg'
import './NewsLetter.css'
import { useState } from 'react'
import toast from 'react-hot-toast';
import { supabase } from '../../supabase-client';

function NewsLetter() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email.trim()) {
            toast.error("Please enter email!");
            return;
        }

        try {
            setLoading(true);

            // --- Check if email already exists
            const { data: existingEmail, error: checkError } = await supabase
                .from('news-letters')
                .select('*')
                .eq('email', email)
                .maybeSingle();

            if (checkError) throw checkError;

            if (existingEmail) {
                toast.error("This email is already subscribed!");
                return;
            }

            // --- Insert subscriber into Supabase
            const { data, error } = await supabase
                .from('news-letters')
                .insert({ email });

            if (error) throw error;

            toast.success("Subscribed Successfully!");
            setEmail("");

        } catch (err) {
            toast.error(err?.message || "Subscription failed");
            console.error(err);

        } finally {
            setLoading(false);
        }
    };

    return (
        <section id='news-letter' className='container overflow-hidden'>
            <div className="bg-white rounded-4xl h-[500px] my-10 flex justify-between items-center overflow-hidden">
                <div className="content w-full text-black ps-10 relative z-[10]">
                    <h2 className='text-5xl font-bold relative z-1'>Subscribe our newsletter</h2>
                    <p className='my-5 max-w-[500px] text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>

                    <form onSubmit={handleSubmit} className='flex gap-5 mt-25'>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='w-[50%] min-w-60 border border-green text-md p-3 outline-0 rounded-full focus:border-green-500'
                            placeholder='Enter your email'
                            required
                        />
                        <Button styles={{ bg: 'bg-green', color: 'text-white' }} disabled={loading}>
                            {loading ? "Subscribing..." : "Subscribe"}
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
