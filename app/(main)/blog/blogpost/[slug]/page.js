export default async function blogpost({ params }) {
  const { slug } = await params;
  const lang = ["javascript", "python", "java", "cpp", "ruby", "go", "php", "kotlin"];
  if (lang.includes(slug)) {
    return (
      <div className="text-center text-lg">
        <h1>Blog Post: {slug}</h1>
      </div>
    );
  } else {
    return (
      <div className="text-center text-lg">
        <h1>Blog Post Not Found</h1>
        <div className="text-center text-lg mt-10">
        </div>
      </div>
    );
  }
  
}
