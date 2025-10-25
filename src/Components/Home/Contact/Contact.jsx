
import contactLogo from "../../../assets/service-CcSpFbbf.webp";

const Contact = () => {
  return (
    <>
      <section id="contact" className="scroll-mt-20">
        <h1 className="text-4xl md:text-5xl font-bold text-primary mb-10 text-center mt-10">
          ContactUs
        </h1>

        <div className="flex flex-col md:flex-row justify-around items-center md:items-start">
          <div className="flex justify-center md:justify-start">
            <img
              src={contactLogo}
              alt="Contact logo"
              className="max-w-[300px] md:max-w-[400px] mt-10 md:mt-20 md:ml-20"
            />
          </div>

          <div className="flex justify-center w-full md:w-auto px-4 md:px-0">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col border-2 rounded-xl bg-white p-5 gap-4 w-full max-w-[400px]"
            >
              <h1 className="text-2xl text-center">Enter The Details</h1>

              <label htmlFor="name">Name</label>
              <input
                className="bg-gray-200 rounded-md p-2 w-full"
                name="name"
                id="name"
                type="text"
                autoCorrect="false"
                placeholder="Enter Your Name"
                required
              />

              <label htmlFor="mail">Mail Id</label>
              <input
                className="bg-gray-200 rounded-md p-2 w-full"
                name="mail"
                id="mail"
                type="email"
                autoCorrect="false"
                placeholder="Enter Your Mail Id"
                required
              />

              <label htmlFor="mobile">Mobile</label>
              <input
                className="bg-gray-200 rounded-md p-2 w-full"
                name="mobile"
                id="mobile"
                type="tel"
                autoCorrect="false"
                placeholder="Enter Your Mobile Number"
                required
              />

              <label htmlFor="Message">Message</label>
              <textarea
                className="bg-gray-200 rounded-md p-2 w-full"
                name="Message"
                id="Message"
                placeholder="Enter Your Message"
                rows={4}
              />

              <button
                type="submit"
                className="bg-blue-300 p-3 rounded-md hover:bg-blue-400 hover:cursor-pointer"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
