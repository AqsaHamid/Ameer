import React from "react";

const PageHeader = ({subTitle, mainTitle, spanText, description}) => {
    return (
        <section className="text-center py-22 px-5 bg-gradient-to-b from-white via-[#ffffff] to-[#fff5f7]">
            <h3 className="text-[#CE4B61] uppercase tracking-wider text-sm font-medium mb-4">
                {subTitle}
            </h3>
            <h1 className="text-[#2D1B18] text-6xl font-bold mb-8 font-serif">
                {mainTitle}
                <span className="text-[#CE4B61] block">{spanText}</span>
            </h1>

            <h4 className="text-[#2D1B18] tracking-widest text-lg leading-relaxed mb-4">
                {description}
            </h4>


        </section>

    );
};

export default PageHeader;