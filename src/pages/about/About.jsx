import React from "react";
import "./About.scss";
import TwoCol from "../../comps/two_col/TwoCol";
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
            
          </div>
        </div>
       </div>
      
    </>
  );
};

export default About;
