import { FaMapMarkerAlt } from 'react-icons/fa';

export default function MapComponent() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-12 items-center">

          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Visit Our <span className="text-blue-600">Headquarters</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Experience the energy of our workspace. We're located in the heart of the innovation district, surrounded by cutting-edge technology companies and vibrant city life.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-blue-100 rounded-lg text-blue-600 mt-1">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Address</h4>
                  <p className="text-gray-600">123 Innovation Drive<br />Tech City, TC 90210, USA</p>
                </div>
              </div>
            </div>

            {/* <button className="mt-6 px-6 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all">
              Get Directions
            </button> */}
          </div>

          <div className="w-full md:w-1/2 h-[400px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-100">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26371286.49767351!2d-113.72252874138127!3d36.21147714150392!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x54eab584e432360b%3A0x1c3bb99243deb742!2sUnited%20States!5e0!3m2!1sen!2sin!4v1709405234567!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
