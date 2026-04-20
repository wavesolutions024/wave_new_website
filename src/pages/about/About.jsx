import React from "react";
import "./About.scss";
import TwoCol from "../../comps/two_col/TwoCol";
import SectionIndi from "../../comps/section_indi/SectionIndi";
const About = () => {
  return (
    <>
      <div className="pagetop parent">
        <div className="pt_cont cont">
          <h1>
            <span> Crafting Digital </span>Excellence with <br />{" "}
            <span>Purpose</span>& Precision
          </h1>
          <p>
            We are more than just a software and marketing company — we are
            growth partners. Our team blends innovation with strategy to deliver
            solutions that empower businesses to scale and succeed in the
            digital world.
          </p>
        </div>
      </div>

      <div class="two_col_sec_parent parent">
        <div class="two_col_sec_cont cont">
          <div class="two_col_left"></div>
          <div class="two_col_right">
            <SectionIndi />
            <h1>
              Who We Are & What <span>Drives Us</span>
            </h1>
            <p>
              At Marko, we specialize in crafting innovative digital marketing
              strategies that drive real business growth. Our about ensures your
              brand stays ahead in the competitive digital landscape.
            </p>
            <p style={{marginTop:"10px"}}  >
              Get to know the passionate team behind the strategies, the values
              that guide us, and the mission that fuels our growth.
            </p>
           
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
