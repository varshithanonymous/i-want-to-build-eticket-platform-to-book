"use client";
import { useState, useEffect, useRef } from "react";

const content = {
  "app_name": "TempleConnect",
  "tagline": "Reserve Your Divine Darshan Seamlessly",
  "hero": {
    "headline": "Experience Divine Darshan Without the Wait",
    "subheadline": "Book your Darshan slots at prominent temples easily and securely.",
    "cta_primary": "Book Now",
    "cta_secondary": "Learn More"
  },
  "auth": {
    "signup_title": "Create Your Account",
    "login_title": "Log in to Your Account",
    "fields": [
      {
        "label": "Name",
        "type": "text",
        "placeholder": "Enter your full name",
        "required": true
      },
      {
        "label": "Email",
        "type": "email",
        "placeholder": "Enter your email",
        "required": true
      },
      {
        "label": "Password",
        "type": "password",
        "placeholder": "Enter a strong password",
        "required": true
      },
      {
        "label": "Phone Number",
        "type": "tel",
        "placeholder": "Enter your phone number",
        "required": false
      }
    ],
    "success_message": {
      "signup": "Your account has been successfully created!",
      "login": "Login successful, welcome back!"
    }
  },
  "form": {
    "title": "Book Your Darshan Slot",
    "description": "Fill out the details below to reserve your Darshan.",
    "fields": [
      {
        "label": "Temple Name",
        "type": "dropdown",
        "options": [
          "Tirupati Balaji Temple",
          "Shirdi Sai Baba Temple",
          "Vaishno Devi Temple",
          "ISKCON Temple Bengaluru",
          "Golden Temple - Amritsar"
        ],
        "required": true
      },
      {
        "label": "Date",
        "type": "date",
        "placeholder": "Select a date for Darshan",
        "required": true
      },
      {
        "label": "Time Slot",
        "type": "dropdown",
        "options": [
          "06:00 AM - 07:00 AM",
          "08:00 AM - 09:00 AM",
          "10:00 AM - 11:00 AM",
          "12:00 PM - 01:00 PM",
          "04:00 PM - 05:00 PM"
        ],
        "required": true
      },
      {
        "label": "Number of Guests",
        "type": "number",
        "placeholder": "Enter number of attendees",
        "required": true
      },
      {
        "label": "Phone Number",
        "type": "tel",
        "placeholder": "Enter your contact number",
        "required": true
      },
      {
        "label": "Email Address",
        "type": "email",
        "placeholder": "Enter your email",
        "required": true
      }
    ],
    "submit_text": "Confirm Booking",
    "success_message": "Your Darshan slot has been successfully booked. A confirmation has been sent to your email."
  },
  "search": {
    "title": "Search Temples",
    "placeholder": "Search for temples by name, location, or features...",
    "filters": [
      {
        "label": "Location",
        "values": [
          "North India",
          "South India",
          "East India",
          "West India"
        ]
      },
      {
        "label": "Popularity",
        "values": [
          "Top Rated",
          "Most Visited"
        ]
      },
      {
        "label": "Features",
        "values": [
          "Wheelchair Accessible",
          "VIP Darshan Available",
          "Online Prasad Delivery"
        ]
      }
    ]
  },
  "calendar": {
    "title": "Select Date and Time for Darshan",
    "description": "Check availability and plan your visit to the temple.",
    "date_picker": {
      "min_date": "2023-10-25",
      "max_date": "2024-12-31",
      "disabled_dates": [
        "2023-11-15",
        "2023-12-25"
      ]
    },
    "time_slots": [
      "06:00 AM - 07:00 AM",
      "08:00 AM - 09:00 AM",
      "10:00 AM - 11:00 AM",
      "12:00 PM - 01:00 PM",
      "04:00 PM - 05:00 PM"
    ]
  },
  "data_table": {
    "title": "Your Booking History",
    "columns": [
      {
        "label": "Temple Name",
        "type": "text"
      },
      {
        "label": "Date",
        "type": "date"
      },
      {
        "label": "Time Slot",
        "type": "text"
      },
      {
        "label": "Number of Guests",
        "type": "number"
      },
      {
        "label": "Status",
        "type": "text"
      }
    ],
    "actions": [
      "View Details",
      "Cancel Booking"
    ]
  },
  "dashboard": {
    "title": "Dashboard",
    "metrics": [
      {
        "label": "Total Bookings",
        "value": "1,250",
        "change": "+12%",
        "icon": "\ud83d\udcc8"
      },
      {
        "label": "Available Slots Today",
        "value": "500",
        "change": "-5%",
        "icon": "\ud83d\udd52"
      },
      {
        "label": "Active Temples",
        "value": "200",
        "change": "+3%",
        "icon": "\ud83d\uded5"
      }
    ],
    "chart_title": "Daily Booking Trends",
    "data_points": [
      {
        "date": "2023-10-01",
        "value": 120
      },
      {
        "date": "2023-10-02",
        "value": 135
      },
      {
        "date": "2023-10-03",
        "value": 140
      }
    ]
  },
  "chatbot": {
    "title": "Need Help?",
    "placeholder": "Type your message...",
    "welcome_message": "Hi! I\u2019m here to assist you with booking your Darshan. How can I help today?",
    "sample_prompts": [
      "How can I book a slot?",
      "What are the top temples in South India?",
      "Can I cancel my booking?"
    ],
    "bot_name": "TempleBot"
  },
  "features": [
    {
      "title": "Temple Selection",
      "description": "Choose from hundreds of renowned temples across India.",
      "icon": "\ud83d\uded5"
    },
    {
      "title": "Real-Time Availability",
      "description": "Check and book available slots instantly.",
      "icon": "\u23f1\ufe0f"
    },
    {
      "title": "Secure Payments",
      "description": "Fast and secure payment processing for your bookings.",
      "icon": "\ud83d\udcb3"
    },
    {
      "title": "Booking History",
      "description": "Track your past and upcoming reservations easily.",
      "icon": "\ud83d\udccb"
    },
    {
      "title": "Virtual Assistance",
      "description": "Get instant help with our intelligent chatbot.",
      "icon": "\ud83e\udd16"
    }
  ],
  "faq": [
    {
      "question": "How do I book a Darshan slot?",
      "answer": "Click on 'Book Now', select a temple, date, and time slot, provide your details, and confirm your booking."
    },
    {
      "question": "Can I cancel or reschedule my booking?",
      "answer": "Yes, you can manage your bookings from the 'Booking History' section in your account."
    },
    {
      "question": "Are VIP Darshan tickets available?",
      "answer": "Some temples offer VIP Darshan services. Check the temple details to learn more."
    },
    {
      "question": "Is payment secure?",
      "answer": "Yes, our platform uses secure payment gateways to ensure your transactions are safe."
    },
    {
      "question": "Can I book for multiple guests?",
      "answer": "Absolutely! Just specify the total number of guests during booking."
    }
  ],
  "cta": {
    "primary": "Sign Up Today",
    "secondary": "Start Booking Now"
  },
  "_meta": {
    "components": [
      {
        "type": "auth",
        "priority": "primary",
        "functionality": "Allows users to sign up, log in, and manage their accounts securely.",
        "requires_state": true
      },
      {
        "type": "form",
        "priority": "primary",
        "functionality": "Collects booking details such as user information, temple selection, date, and time.",
        "requires_state": true
      },
      {
        "type": "search",
        "priority": "primary",
        "functionality": "Allows users to search for temples by name, location, or features, and filter available slots.",
        "requires_state": true
      },
      {
        "type": "calendar",
        "priority": "primary",
        "functionality": "Enables users to select specific dates and time slots for Darshan reservations.",
        "requires_state": true
      },
      {
        "type": "data_table",
        "priority": "secondary",
        "functionality": "Displays booking history and upcoming reservations in a sortable table format.",
        "requires_state": true
      },
      {
        "type": "dashboard",
        "priority": "secondary",
        "functionality": "Shows metrics like the number of bookings, available slots, and temple activity.",
        "requires_state": true
      },
      {
        "type": "chatbot",
        "priority": "secondary",
        "functionality": "Provides real-time assistance for users by answering questions and guiding them through the booking process.",
        "requires_state": true
      },
      {
        "type": "hero",
        "priority": "secondary",
        "functionality": "Highlights the purpose of the platform with a headline and Call-to-Action button.",
        "requires_state": false
      },
      {
        "type": "features",
        "priority": "secondary",
        "functionality": "Lists the main features of the platform, such as temple selection, real-time availability, and secure payments.",
        "requires_state": false
      },
      {
        "type": "faq",
        "priority": "secondary",
        "functionality": "Answers common questions about the booking process and platform usage.",
        "requires_state": false
      },
      {
        "type": "cta",
        "priority": "secondary",
        "functionality": "Encourages users to sign up or start booking with a clear call-to-action.",
        "requires_state": false
      }
    ],
    "app_type": "functional",
    "interactive_level": "high"
  }
};
const design = {
  "colors": {
    "primary": "#6366f1",
    "secondary": "#ec4899",
    "accent": "#f59e0b",
    "background": "#0f172a",
    "surface": "#1e293b",
    "text": "#f1f5f9",
    "text_secondary": "#94a3b8",
    "border": "#334155",
    "success": "#10b981",
    "error": "#ef4444",
    "warning": "#f59e0b"
  },
  "typography": {
    "heading_font": "font-sans",
    "body_font": "font-sans",
    "scale": "normal"
  },
  "spacing": {
    "scale": "normal",
    "section_padding": "py-20",
    "element_gap": "gap-6"
  },
  "borders": {
    "radius": "rounded-xl",
    "width": "border"
  },
  "shadows": {
    "card": "shadow-lg",
    "button": "shadow-md",
    "hover": "hover:shadow-xl"
  },
  "animations": {
    "speed": "normal",
    "style": "smooth"
  },
  "layout": {
    "max_width": "max-w-6xl",
    "grid_cols": "3",
    "style": "centered"
  }
};


function ContactForm() {
  const [formData, setFormData] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const fields = [{"label": "Temple Name", "type": "dropdown", "options": ["Tirupati Balaji Temple", "Shirdi Sai Baba Temple", "Vaishno Devi Temple", "ISKCON Temple Bengaluru", "Golden Temple - Amritsar"], "required": true}, {"label": "Date", "type": "date", "placeholder": "Select a date for Darshan", "required": true}, {"label": "Time Slot", "type": "dropdown", "options": ["06:00 AM - 07:00 AM", "08:00 AM - 09:00 AM", "10:00 AM - 11:00 AM", "12:00 PM - 01:00 PM", "04:00 PM - 05:00 PM"], "required": true}, {"label": "Number of Guests", "type": "number", "placeholder": "Enter number of attendees", "required": true}, {"label": "Phone Number", "type": "tel", "placeholder": "Enter your contact number", "required": true}, {"label": "Email Address", "type": "email", "placeholder": "Enter your email", "required": true}];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    
    fields.forEach(field => {
      if (field.required && !formData[field.label]) {
        newErrors[field.label] = 'This field is required';
      }
    });

    if (Object.keys(newErrors).length === 0) {
      // Success!
      setSubmitted(true);
      console.log('Form submitted:', formData);
    } else {
      setErrors(newErrors);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 text-center rounded-xl shadow-lg"
           style={{ background: '#1e293b' }}>
        <div className="text-6xl mb-4">✅</div>
        <h3 className="text-2xl font-bold mb-2">Your Darshan slot has been successfully booked. A confirmation has been sent to your email.</h3>
        <p className="opacity-70">We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <div className="p-8 rounded-xl shadow-lg"
         style={{ background: '#1e293b' }}>
      <h3 className="text-2xl font-bold mb-2">Book Your Darshan Slot</h3>
      <p className="opacity-70 mb-6">Fill out the details below to reserve your Darshan.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {fields.map((field, i) => (
          <div key={i}>
            <label className="block text-sm font-medium mb-2">
              {field.label} {field.required && <span style={{color: '#ef4444'}}>*</span>}
            </label>
            <input
              type={field.type}
              placeholder={field.placeholder}
              value={formData[field.label] || ''}
              onChange={(e) => setFormData(prev => ({...prev, [field.label]: e.target.value}))}
              className="w-full px-4 py-3 rounded-xl border outline-none transition"
              style={{
                background: '#0f172a',
                borderColor: errors[field.label] ? '#ef4444' : '#334155',
                color: '#f1f5f9'
              }}
            />
            {errors[field.label] && (
              <p className="text-sm mt-1" style={{color: '#ef4444'}}>
                {errors[field.label]}
              </p>
            ))}
          </div>
        ))}

        <button
          type="submit"
          className="w-full py-4 rounded-xl font-bold text-lg shadow-md hover:opacity-90 transition"
          style={{ background: '#6366f1' }}
        >
          Confirm Booking
        </button>
      </form>
    </div>
  );
}


function Dashboard() {
  const metrics = [{"label": "Total Bookings", "value": "1,250", "change": "+12%", "icon": "\ud83d\udcc8"}, {"label": "Available Slots Today", "value": "500", "change": "-5%", "icon": "\ud83d\udd52"}, {"label": "Active Temples", "value": "200", "change": "+3%", "icon": "\ud83d\uded5"}];
  
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Dashboard</h2>
      
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {metrics.map((metric, i) => (
          <div key={i} className="p-6 rounded-xl shadow-lg"
               style={{ background: '#1e293b' }}>
            <div className="flex justify-between items-start mb-4">
              <div className="text-3xl">{metric.icon}</div>
              <span className="text-sm font-medium px-2 py-1 rounded-xl"
                    style={{ background: '#10b98120', color: '#10b981' }}>
                {metric.change}
              </span>
            </div>
            <p className="text-sm opacity-60 mb-1">{metric.label}</p>
            <p className="text-3xl font-bold">{metric.value}</p>
          </div>
        ))}
      </div>

      {/* Chart Placeholder */}
      <div className="p-8 rounded-xl shadow-lg"
           style={{ background: '#1e293b' }}>
        <h3 className="text-xl font-bold mb-4">Daily Booking Trends</h3>
        <div className="h-64 flex items-end justify-around gap-2">
          {[40, 65, 55, 80, 70, 90, 75].map((height, i) => (
            <div key={i} className="flex-1 rounded-xl transition-all hover:opacity-80"
                 style={{ 
                   height: `${height}%`,
                   background: `linear-gradient(to top, #6366f1, #f59e0b)`
                 }}>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


function ChatBot() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: "Hi! I\u2019m here to assist you with booking your Darshan. How can I help today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const samplePrompts = ["How can I book a slot?", "What are the top temples in South India?", "Can I cancel my booking?"];

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    
    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const botMessage = {
        role: 'assistant',
        content: `You said: "${text}". This is a demo response. Integrate with your backend API for real responses!`
      };
      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col h-[600px] rounded-xl overflow-hidden shadow-lg"
         style={{ background: '#1e293b' }}>
      
      {/* Header */}
      <div className="p-4 border-b" style={{ borderColor: '#334155' }}>
        <h3 className="text-xl font-bold">Need Help?</h3>
        <p className="text-sm opacity-60">TempleBot</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-3 rounded-xl`}
                 style={{
                   background: msg.role === 'user' 
                     ? '#6366f1' 
                     : '#0f172a',
                   color: '#f1f5f9'
                 }}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="px-4 py-3 rounded-xl"
                 style={{ background: '#0f172a' }}>
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Sample Prompts */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex flex-wrap gap-2">
          {samplePrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => sendMessage(prompt)}
              className="px-3 py-1 text-sm rounded-xl border hover:opacity-80 transition"
              style={{ borderColor: '#334155' }}
            >
              {prompt}
            </button>
          ))}
        </div>
      ))}

      {/* Input */}
      <div className="p-4 border-t" style={{ borderColor: '#334155' }}>
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 rounded-xl border outline-none"
            style={{
              background: '#0f172a',
              borderColor: '#334155',
              color: '#f1f5f9'
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={loading || !input.trim()}
            className="px-6 py-3 rounded-xl font-semibold disabled:opacity-50 transition shadow-md"
            style={{ background: '#6366f1' }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}


export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b"
           style={{borderColor: design.colors.border, background: `${design.colors.background}dd`}} >
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="font-sans text-2xl font-bold">
            {content.app_name || 'App'}
          </h1>
          <button className="rounded-xl px-6 py-2 font-semibold shadow-md hover:opacity-90 transition"
                  style={{background: design.colors.primary}} >
            Get Started
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20">
        <ContactForm />
<Dashboard />
<ChatBot />

      <section className="text-center py-20 max-w-6xl mx-auto px-6">
        <h1 className="font-sans text-5xl md:text-6xl font-bold mb-6">
          Experience Divine Darshan Without the Wait
        </h1>
        <p className="text-xl md:text-2xl opacity-80 mb-8 max-w-3xl mx-auto">
          Book your Darshan slots at prominent temples easily and securely.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <button className="rounded-xl px-8 py-4 text-lg font-bold shadow-md hover:opacity-90 transition"
                  style={{background: '#6366f1'}}> 
            Book Now
          </button>
          <button className="rounded-xl border-2 px-8 py-4 text-lg font-semibold hover:opacity-80 transition"
                  style={{borderColor: '#334155'}}> 
            Learn More
          </button>
        </div>
      </section>


      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="font-sans text-4xl font-bold text-center mb-12">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div key=0 className="rounded-xl p-8 shadow-lg hover:hover:shadow-xl transition"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">🛕</div>
            <h3 className="font-sans text-xl font-bold mb-3">Temple Selection</h3>
            <p className="opacity-70">Choose from hundreds of renowned temples across India.</p>
          </div>
          <div key=1 className="rounded-xl p-8 shadow-lg hover:hover:shadow-xl transition"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">⏱️</div>
            <h3 className="font-sans text-xl font-bold mb-3">Real-Time Availability</h3>
            <p className="opacity-70">Check and book available slots instantly.</p>
          </div>
          <div key=2 className="rounded-xl p-8 shadow-lg hover:hover:shadow-xl transition"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">💳</div>
            <h3 className="font-sans text-xl font-bold mb-3">Secure Payments</h3>
            <p className="opacity-70">Fast and secure payment processing for your bookings.</p>
          </div>
          <div key=3 className="rounded-xl p-8 shadow-lg hover:hover:shadow-xl transition"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">📋</div>
            <h3 className="font-sans text-xl font-bold mb-3">Booking History</h3>
            <p className="opacity-70">Track your past and upcoming reservations easily.</p>
          </div>
          <div key=4 className="rounded-xl p-8 shadow-lg hover:hover:shadow-xl transition"
               style={{background: '#1e293b'}} >
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="font-sans text-xl font-bold mb-3">Virtual Assistance</h3>
            <p className="opacity-70">Get instant help with our intelligent chatbot.</p>
          </div>
        </div>
      </section>

      </main>

      {/* Footer */}
      <footer className="border-t py-12 text-center opacity-60"
              style={{borderColor: design.colors.border}} >
        <p>© 2024 {content.app_name} • Built with AI</p>
        <p className="text-sm mt-2">App Type: functional • Interactive Level: high</p>
      </footer>
    </div>
  );
}
