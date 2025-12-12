const Title = ({ text1, text2, desc, className }) => {
  return (
    <div className={`text-center ${className}`}>
      <div className="inline-flex gap-2 items-center mb-3">
        <h2 className="text-neutral-600 text-2xl lg:text-3xl 2xl:text-4xl uppercase">
          {text1} <span className="font-medium text-neutral-700">{text2}</span>
        </h2>
        <p className="w-8 h-[1px] sm:w-12 sm:h-[2px] bg-neutral-600"></p>
      </div>

      <p className="text-neutral-600 text-xs sm:text-sm md:text-base">{desc}</p>
    </div>
  );
};

export default Title;
