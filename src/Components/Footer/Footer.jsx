import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer id="footer" className='container py-15'>
            <h1 className='text-2xl font-bold text-center'>Food <span className='text-brown'>Gala</span></h1>
            <div className='mt-10 flex flex-wrap gap-10 justify-between'>
                <div>
                    <h3 className='text-3xl'>Contact Us</h3>
                    <ul>
                        <li className='my-2'><i className="fa-regular fa-message"></i> israrahmadtech@gmail.com</li>
                        <li><i className="fa-solid fa-headphones"></i> 03358335803</li>
                        <ul className='flex gap-5 mt-4'>
                            <li><a href="#"><i className="text-lg fa-brands fa-facebook-f"></i></a></li>
                            <li><a href="#"><i className="text-lg fa-brands fa-whatsapp"></i></a></li>
                            <li><a href="#"><i className="text-lg fa-brands fa-instagram"></i></a></li>
                            <li><a href="#"><i className="text-lg fa-brands fa-linkedin-in"></i></a></li>
                        </ul>
                    </ul>
                </div>
                <div>
                    <h3 className='text-3xl'>Quick Links</h3>
                    <ul>
                        <li className='my-2'><Link>Home</Link></li>
                        <li className='my-2'><Link>Menu</Link></li>
                        <li className='my-2'><Link>About</Link></li>
                        <li className='my-2'><Link>Blogs</Link></li>
                        <li className='my-2'><Link>Contact</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-3xl'>Address</h3>
                    <p className='max-w-60 text-lg text-[#ddd] mt-4'>SMIT Peshawar — Opposite Jan’s Deli, University Town, Peshawar, Khyber Pakhtunkhwa.</p>
                </div>
            </div>
            <div className='border-t-[2px] border-dashed text-center mt-5 pt-3'>
                <p>Copyright 2025, All rights reserved</p>
            </div>
        </footer>
    )
}

export default Footer