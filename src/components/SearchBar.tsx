export function SearchBar() {
  return (
    <form className="flex gap-2">
      <input
        name="query"
        placeholder="Job title, skills, or company"
        className="h-11 flex-1 rounded-md border border-zinc-300 px-4"
      />
      <button type="submit" className="h-11 rounded-md bg-blue-700 px-5 font-medium text-white">
        Search
      </button>
    </form>
  );
}
