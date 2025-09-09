import logo from '../../assets/logo-footer.png'
import cover from '../../assets/bg-shadow.png'
const Footer = () => {
    return (
        <div className="relative ">
            {/* div */}
           <div className='mx-auto container'>
            <div className="rounded bg-cover object-contain  absolute -top-52  w-[1340px] h-[384px]" style={{ backgroundImage: `url(${cover})` }}>
                <div className='flex flex-col text-center mt-11 gap-10 '>
                    <h2 className='text-3xl font-bold'>Subscribe to our Newsletter</h2>
                    <p className='text-xl text-gray-400'>Get the latest updates and news right in your inbox!</p>
                    <div className='flex justify-center'>
                       <fieldset className="form-control w-80 text-center">
                        
                        <div className="join">
                            <input
                                type="text"
                                placeholder="username@site.com"
                                className="input input-bordered join-item" />
                            <button className="btn btn-primary join-item">Subscribe</button>
                        </div>
                    </fieldset> 
                    </div>
                    
                </div>
            </div>
           </div>
                
            <footer className="footer h-[789px] bg-[#06091a]  items-center text-white  p-10 ">
                <div >
                <img src={logo} alt="" />
                </div>
                     <nav>
                    <h6 className="footer-title">About Us</h6>
                    <p>We are a passionate team <br /> dedicated to providing the best <br /> services to our customers.</p>
                </nav>
                <nav>
                    <h6 className="footer-title">Quick Links</h6>
                    <a className="link link-hover">Home</a>
                    <a className="link link-hover">Fixture</a>
                    <a className="link link-hover">Teams</a>
                    <a className="link link-hover">Schedules</a>
                </nav>
                
                <form>
                    <h6 className="footer-title">Subscribe</h6>
                    <fieldset className="form-control w-80">
                        <label className="label">
                            <span className="label-text text-white">Subscribe to our newsletter for the latest updates.</span>
                        </label>
                        <div className="join">
                            <input
                                type="text"
                                placeholder="username@site.com"
                                className="input input-bordered join-item" />
                            <button className="btn btn-primary join-item">Subscribe </button>
                        </div>
                    </fieldset>
                </form>
               
               
            </footer>
        </div>
    );
};

export default Footer;