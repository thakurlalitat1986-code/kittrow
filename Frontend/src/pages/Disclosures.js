import React from "react";
import "./5pagescommon.css";
import pdfIcon from "../assets/images/pdf.png";

const Disclosures = () => {
  return (
    <div>
      <section className="container cont-p sec-space">
        <div className="row justify-content-center">
          <div className="col-sm-12">
            <div>
              <section className="container cont-p sec-space">
                <div className="row justify-content-center">
                  <div className="col-sm-10">
                    <h3 className="d-hd mt-3">Download regulations</h3>
                    <ul className="down-box mt-3">
                      <li>
                        <a
                          href="pdf-files/CELEX_32023R1114_EN_TXT-1.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>
                            <img src={pdfIcon} />
                          </span>
                          <h4>Regulation 2023/1114</h4>
                          <p>Regulation 2023/1114 – Markets in crypto-assets</p>
                        </a>
                      </li>
                      <li>
                        <a
                          href="pdf-files/CELEX_32023R1113_EN_TXT-2.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>
                            <img src={pdfIcon} />
                          </span>
                          <h4>Regulation 2023/1113</h4>
                          <p>
                            Regulation 2023/1113 – Information accompanying
                            transfers of funds and certain crypto-assets
                          </p>
                        </a>
                      </li>
                      <li>
                        <a
                          href="pdf-files/CELEX_32018L1673_EN_TXT-3.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>
                            <img src={pdfIcon} />
                          </span>
                          <h4>Directive 2018/1673</h4>
                          <p>
                            Directive 2018/1673 – Combating money laundering
                          </p>
                        </a>
                      </li>
                    </ul>
                    <div className="mt-3">
                      <div className="accordion" id="accordionExample">
                        <h4 className="text">AML /CFT Standards</h4>
                        <div className="accordion-item">
                          <h2 className="accordion-header" id="headingOne">
                            <button
                              className="accordion-button"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseOne"
                              aria-expanded="true"
                              aria-controls="collapseOne"
                            >
                              FATF Recommendations
                            </button>
                          </h2>
                          <div
                            id="collapseOne"
                            className="accordion-collapse collapse show"
                            aria-labelledby="headingOne"
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <ul className="fq-menu">
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/FATF-Methodology-22-Feb-2013.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Methodology for Assessing Technical
                                    Compliance with the <br></br>FATF
                                    Recommendations and the Effectiveness of
                                    AML/CFT Systems (February 2013)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/FATF-Standards-40-Recommendations-rc.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    FATF 40 Recommendations (October 2003, as
                                    amended in October 2004)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/FATF-Standards-IX-Special-Recommendations-and-IN-rc.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    FATF IX Special Recommendations (October
                                    2001, as amended in February 2008)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/methodology.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Methodology for Assessing Compliance with
                                    the FATF 40 Recommendations and the{" "}
                                    <br></br> FATF 9 Special Recommendations
                                    (February 2004, updated in February 2009){" "}
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2 className="accordion-header" id="headingTwo">
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseTwo"
                              aria-expanded="false"
                              aria-controls="collapseTwo"
                            >
                              Council of Europe
                            </button>
                          </h2>
                          <div
                            id="collapseTwo"
                            className="accordion-collapse collapse"
                            aria-labelledby="headingTwo"
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <ul className="fq-menu">
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CETS_141.docx.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Council of Europe Convention on Laundering,
                                    Search, <br></br>Seizure and Confiscation of
                                    the Proceeds from Crime (CETS No. 141)
                                    (1990)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CETS_196_EN.docx.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Council of Europe Convention on Laundering,
                                    Search, Seizure and <br></br>Confiscation of
                                    the Proceeds from Crime and on the Financing
                                    of Terrorism (CETS No. 198)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CETS_198.docx.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Council of Europe Convention on the
                                    Prevention of Terrorism (CETS No. 196)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CM_PV2015125finalE.doc"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Additional Protocol to the Council of Europe
                                    Convention on the Prevention of Terrorism
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2 className="accordion-header" id="headingThree">
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseThree"
                              aria-expanded="false"
                              aria-controls="collapseThree"
                            >
                              European Union Legislation
                            </button>
                          </h2>
                          <div
                            id="collapseThree"
                            className="accordion-collapse collapse"
                            aria-labelledby="headingThree"
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <ul className="fq-menu">
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CELEX-32005L0060-EN-TXT.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Directive 2005/60/EC of the European
                                    Parliament and of the Council of 26 October
                                    2005 on the <br></br>prevention of the use
                                    of the financial system for the purpose of
                                    money laundering and terrorist financing{" "}
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CELEX-32006L0070-EN-TXT.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Commission Directive 2006/70/EC of 1 August
                                    2006 laying down implementing measures for
                                    Directive <br></br> 2005/60/EC of the
                                    European Parliament and of the Council as
                                    regards the definition of politically{" "}
                                    <br></br> exposed person and the technical
                                    criteria for simplified customer due
                                    diligence procedures <br></br> and for
                                    exemption on grounds of a financial activity
                                    conducted on an occasional or very limited
                                    basis{" "}
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CELEX-32006R1781-EN-TXT.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Regulation (EC) no. 1781/2006 on information
                                    on the payer accompanying transfer of funds{" "}
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CELEX-32005R1889-EN-TXT.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Regulation (EC) no. 1889/2005 on controls of
                                    cash entering or leaving the Community{" "}
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CELEX-32007L0064-EN-TXT-1.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Directive 2007/64/EC of the European
                                    Parliament and the Council of 13 November
                                    2007 on payment services<br></br> in the
                                    internal market amending Directives 97/7/EC,
                                    2002/65/EC, 2005/60/EC and 2006/48/EC and
                                    <br></br>
                                    repealing Directive 97/5/EC
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                        <div className="accordion-item">
                          <h2 className="accordion-header" id="headingThree">
                            <button
                              className="accordion-button collapsed"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseFour"
                              aria-expanded="false"
                              aria-controls="collapseFour"
                            >
                              International Conventions
                            </button>
                          </h2>
                          <div
                            id="collapseFour"
                            className="accordion-collapse collapse"
                            aria-labelledby="headingThree"
                            data-bs-parent="#accordionExample"
                          >
                            <div className="accordion-body">
                              <ul className="fq-menu">
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/convention_1988_en.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    UN Convention on Illicit Traffic in Narcotic
                                    Drugs and Psychotropic Substances (Vienna
                                    Convention, 1988)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/08-50026_E.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    UN Convention against Corruption (Merida
                                    Convention, 2003)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/CELEX-32006L0070-EN-TXT.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Commission Directive 2006/70/EC of 1 August
                                    2006 laying down implementing measures for
                                    Directive <br></br>
                                    2005/60/EC of the European Parliament and of
                                    the Council as regards the definition of
                                    politically<br></br>
                                    exposed person and the technical criteria
                                    for simplified customer due diligence
                                    procedures and for<br></br>
                                    exemption on grounds of a financial activity
                                    conducted on an occasional or very limited
                                    basis{" "}
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files//Conv6-english.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Convention on the Physical Protection of
                                    Nuclear Material (1980)
                                  </a>
                                </li>
                                <li className="dropdown-item">
                                  <a
                                    href="pdf-files/XVIII-9.en_.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    International Convention for the Suppression
                                    of Terrorist Bombings (1997)
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        <br />
                        <br />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Disclosures;
