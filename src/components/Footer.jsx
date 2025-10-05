// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import { faXTwitter, faLinkedin, faFacebook, faEnvelope } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXTwitter, faLinkedin, faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'


function Footer() {
    
    return(
        <div className="bg-black mt-[100px]">
            <div className="w-10/12 mx-auto pt-[50px]">
                <div className="footer_container grid grid-cols-1 md:grid-cols-6 gap-5 text-white">

                    <div className="col-span-2 p-3">
                        <h1 className="text-2xl font-bold py-3">CS — Ticket System</h1>

                        <p className="text-md text-gray-300">Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy 
                            text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                    </div>

                    <div className="p-3">
                        <h3 className="text-xl font-bold py-3">Company</h3>
                        <ul className="text-gray-300">
                            <a href=""><li className="pt-2">About Us</li></a>
                            <a href=""><li className="pt-2">Our Mission</li></a>
                            <a href=""><li className="pt-2">Contact Sealed</li></a>
                        </ul>
                    </div>

                    <div className="p-3">
                        <h3 className="text-xl font-bold py-3">Services</h3>
                        <ul className="text-gray-300">
                            <a href=""><li className="pt-2">Products & Services</li></a>
                            <a href=""><li className="pt-2">Customer Stories</li></a>
                            <a href=""><li className="pt-2">Download Apps</li></a>
                        </ul>
                    </div>

                    <div className="p-3">
                        <h3 className="text-xl font-bold py-3">Information</h3>
                        <ul className="text-gray-300">
                            <a href=""><li className="pt-2">Privacy Policy</li></a>
                            <a href=""><li className="pt-2">Terms & Conditions</li></a>
                            <a href=""><li className="pt-2">Join Us</li></a>
                        </ul>
                    </div>

                    <div className="p-3">
                        <h3 className="text-xl font-bold py-3">Social Links</h3>
                        <ul className="text-gray-300">
                            <a href=""><li className="pt-2"><FontAwesomeIcon icon={faXTwitter} /> @CS — Ticket System</li></a>
                            <a href=""><li className="pt-2"><FontAwesomeIcon icon={faLinkedin} /> @CS — Ticket System</li></a>
                            <a href=""><li className="pt-2"><FontAwesomeIcon icon={faFacebook} /> @CS — Ticket System</li></a>
                            <a href=""><li className="pt-2"><FontAwesomeIcon icon={faEnvelope} /> support@cst.com</li></a>
                        </ul>
                    </div>

                </div>

                <div className="mt-10">
                    <p className="text-white border-t-1 border-gray-500 text-center p-5">© 2025 CS — Ticket System. All rights reserved.</p>
                </div>
            </div>
        </div>
    )
}

export default Footer;