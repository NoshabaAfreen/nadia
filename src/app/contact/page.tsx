export default function ContactPage() {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg max-w-xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
      <form className="space-y-4">
        <input
          type="text"
          placeholder="noshsaba afreen"
          className="w-full p-3 border rounded-md"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-3 border rounded-md"
        />
        <textarea
          placeholder="i am a student of ai."
          className="w-full p-3 border rounded-md"
        ></textarea>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg">
          Send
        </button>
      </form>
    </div>
  );
}
