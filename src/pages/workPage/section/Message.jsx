const Message = ({ message }) => {
  if (!message) {
    return null;
  }

  return (
    <section className="flex flex-col gap-[48px] border-2 rounded-[8px] border-red-500 bg-red-500/[.10] p-[24px]">
      {/* Outcome */}
      {message && <div className="sectiontagline text-red-500">{message}</div>}
    </section>
  );
};

export default Message;
