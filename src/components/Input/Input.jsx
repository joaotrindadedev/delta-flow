const Input = ({ text, type, placeholder, id, value, onChange, style }) => {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-white text-[20px]">
        {text} <span className="text-red-600">*</span>
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={style}
        className="bg-[#272727] px-2.5! text-[20px] placeholder:text-[20px] text-white outline-none focus:ring-2 focus:ring-[#1F6ED4] w-125 h-10"
      />
    </div>
  );
};

export default Input;
