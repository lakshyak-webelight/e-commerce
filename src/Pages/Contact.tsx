import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, PhoneCallIcon } from "lucide-react";

function Contact() {
  return (
    <section className="bg-white py-16 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact Info */}
        <div className="space-y-6">
          <Card className="p-6 shadow-md rounded-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-brand p-3 rounded-full">
                <PhoneCallIcon className="text-input w-6 h-6" />
              </div>

              <h3 className="text-lg font-semibold">Call To Us</h3>
            </div>

            <div className="space-y-2 text-gray-600">
              <p>We are available 24/7, 7 days a week.</p>
              <p>Phone: +8801769478363</p>
              <p>Phone: +8801769478364</p>
            </div>
          </Card>

          <Card className="p-6 shadow-md rounded-xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-brand p-3 rounded-full">
                <Mail className="text-input w-6 h-6" />
              </div>

              <h3 className="text-lg font-semibold">Write To Us</h3>
            </div>

            <div className="space-y-2 text-gray-600">
              <p>Fill out our form and we will contact you within 24 hours.</p>
              <p>Email: customer@exclusive.com</p>
              <p>Email: support@exclusive.com</p>
            </div>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="p-8 shadow-lg rounded-xl">
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
              <Input placeholder="Your Phone" />
            </div>

            <Textarea
              placeholder="Your Message"
              className="h-52 resize-y overflow-y-auto mb-6"
            />
            <div className="flex justify-end">
              <Button className="bg-brand text-input px-8 py-6">
                Send Message
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

export default Contact;
