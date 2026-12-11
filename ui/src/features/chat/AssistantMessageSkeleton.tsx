const AssistantMessageSkeleton = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Assistant is generating a response"
      className={`my-8 w-full max-w-full overflow-hidden text-[#121212] bg-[#E9EAEC] dark:bg-[#232530] rounded-xl border-l-4 border-red-600/70 pl-6 `}
    >
      <div className={`w-full p-4 rounded-xl dark:text-[#F2F2F4]`}>
        <span className="sr-only">Assistant is generating a response...</span>

        <div className="flex flex-col gap-3">
          <div className="shimmer h-3.5 w-2/5 rounded-full" />
          <div className="shimmer h-3 w-11/12 rounded-full" />
          <div className="shimmer h-3 w-3/4 rounded-full" />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="shimmer h-8 rounded-lg" />
          <div className="shimmer h-8 rounded-lg" />
          <div className="shimmer h-8 rounded-lg" />
          <div className="shimmer h-8 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

export default AssistantMessageSkeleton
