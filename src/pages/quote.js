import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';
import '../assets/css/theme.css';

// imagic-backend. Override with VITE_API_URL (e.g. http://localhost:5000 when running it locally).
const API_URL = (import.meta.env.VITE_API_URL || 'https://api.imagicstudio.co').replace(/\/+$/, '');


const Quote = () => {
  
const [estimatedTurnaround, setTurnaround] = useState(''); 
const [serviceRequired, setServiceRequired] = useState(''); 
const [country, setCountry] = useState(''); 

const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [company, setCompany] = useState('');
const [phone, setPhone] = useState('');
const [industry, setIndustry] = useState('');
const [budget, setBudget] = useState('');
const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);





  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name || !email || !phone || !company) {
      return toast.error('Please fill name, email, phone and company name');
    }

    setLoading(true);
    try {
      const { data } = await axios.post(`${API_URL}/api/quote`, {
        name, email, company, phone, industry, budget, description, estimatedTurnaround, country, serviceRequired,
        // Hidden honeypot field: real visitors leave it empty.
        prefix: event.target.elements.prefix?.value || '',
      });
      toast.success(data.message);

      setTurnaround('');
      setServiceRequired('');
      setCountry('');
      setName('');
      setEmail('');
      setCompany('');
      setPhone('');
      setIndustry('');
      setBudget('');
      setDescription('');
    } catch (err) {
      toast.error(
        err.response && err.response.data && err.response.data.message
          ? err.response.data.message
          : 'We could not send your request. Please try again, or email us directly.'
      );
    } finally {
      setLoading(false);
    }
  };

    return (

        <div className="img-root">
  <section className="imbanner">
    <div className="img-container">
      <span className="img-eyebrow img-eyebrow--on-ink">Request a quote</span>
      <h1>Tell us about the project. We'll send back real numbers.</h1>
      <p className="imbanner-crumbs"><Link to="/">Home</Link> / Quote</p>
    </div>
  </section>

  <section className="img-section img-section--white">
    <div className="img-container">
      <ToastContainer position="bottom-center" limit={1} />
      <div className="imform-shell">
        <div>
          <form id="freelance-quote" onSubmit={handleSubmit}>
                  <div className="imform-row">
                  <div className="imform-group">
                    <label>Name</label>
                   <input type="text" 
                    name="name" 
                    id="name" 
                    value={name}
                    onChange={event => setName(event.target.value)} 
                    placeholder="John Doe" 
                   />
                  </div>
                  <div className="imform-group">
                    <label>Email</label>
                    <input type="email" 
                    name="email" 
                    id="email" 
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    placeholder="user@company.com" />
                  </div>
                  </div>
                  <div className="imform-row">
                  <div className="imform-group">
                    <label>Phone</label>
                    <input type="text" 
                    name="phone" 
                    id="phone" 
                    value={phone}
                    onChange={event => setPhone(event.target.value)} 
                    placeholder="011-234-5678" />
                  </div>
                  <div className="imform-group">
                    <label>Country</label>
                    <select 
                    name="country" 

                     value={country} 
                      onChange={e => setCountry(e.target.value)}
                    id="country">
                      <option value="" selected>-- Select One --</option>
                      <option value="AF">Afghanistan</option>
                      <option value="AL">Albania</option>
                      <option value="DZ">Algeria</option>
                      <option value="AD">Andorra</option>
                      <option value="AO">Angola</option>
                      <option value="AI">Anguilla</option>
                      <option value="AQ">Antarctica</option>
                      <option value="AG">Antigua and Barbuda</option>
                      <option value="AR">Argentina</option>
                      <option value="AM">Armenia</option>
                      <option value="AW">Aruba</option>
                      <option value="AU">Australia</option>
                      <option value="AT">Austria</option>
                      <option value="AZ">Azerbaijan</option>
                      <option value="BS">Bahamas</option>
                      <option value="BH">Bahrain</option>
                      <option value="BD">Bangladesh</option>
                      <option value="BB">Barbados</option>
                      <option value="BY">Belarus</option>
                      <option value="PW">Belau</option>
                      <option value="BE">Belgium</option>
                      <option value="BZ">Belize</option>
                      <option value="BJ">Benin</option>
                      <option value="BM">Bermuda</option>
                      <option value="BT">Bhutan</option>
                      <option value="BO">Bolivia</option>
                      <option value="BQ">Bonaire, Saint Eustatius and Saba</option>
                      <option value="BA">Bosnia and Herzegovina</option>
                      <option value="BW">Botswana</option>
                      <option value="BV">Bouvet Island</option>
                      <option value="BR">Brazil</option>
                      <option value="IO">British Indian Ocean Territory</option>
                      <option value="VG">British Virgin Islands</option>
                      <option value="BN">Brunei</option>
                      <option value="BG">Bulgaria</option>
                      <option value="BF">Burkina Faso</option>
                      <option value="BI">Burundi</option>
                      <option value="KH">Cambodia</option>
                      <option value="CM">Cameroon</option>
                      <option value="CA">Canada</option>
                      <option value="CV">Cape Verde</option>
                      <option value="KY">Cayman Islands</option>
                      <option value="CF">Central African Republic</option>
                      <option value="TD">Chad</option>
                      <option value="CL">Chile</option>
                      <option value="CN">China</option>
                      <option value="CX">Christmas Island</option>
                      <option value="CC">Cocos (Keeling) Islands</option>
                      <option value="CO">Colombia</option>
                      <option value="KM">Comoros</option>
                      <option value="CG">Congo (Brazzaville)</option>
                      <option value="CD">Congo (Kinshasa)</option>
                      <option value="CK">Cook Islands</option>
                      <option value="CR">Costa Rica</option>
                      <option value="HR">Croatia</option>
                      <option value="CU">Cuba</option>
                      <option value="CW">Cura&Ccedil;ao</option>
                      <option value="CY">Cyprus</option>
                      <option value="CZ">Czech Republic</option>
                      <option value="DK">Denmark</option>
                      <option value="DJ">Djibouti</option>
                      <option value="DM">Dominica</option>
                      <option value="DO">Dominican Republic</option>
                      <option value="EC">Ecuador</option>
                      <option value="EG">Egypt</option>
                      <option value="SV">El Salvador</option>
                      <option value="GQ">Equatorial Guinea</option>
                      <option value="ER">Eritrea</option>
                      <option value="EE">Estonia</option>
                      <option value="ET">Ethiopia</option>
                      <option value="FK">Falkland Islands</option>
                      <option value="FO">Faroe Islands</option>
                      <option value="FJ">Fiji</option>
                      <option value="FI">Finland</option>
                      <option value="FR">France</option>
                      <option value="GF">French Guiana</option>
                      <option value="PF">French Polynesia</option>
                      <option value="TF">French Southern Territories</option>
                      <option value="GA">Gabon</option>
                      <option value="GM">Gambia</option>
                      <option value="GE">Georgia</option>
                      <option value="DE">Germany</option>
                      <option value="GH">Ghana</option>
                      <option value="GI">Gibraltar</option>
                      <option value="GR">Greece</option>
                      <option value="GL">Greenland</option>
                      <option value="GD">Grenada</option>
                      <option value="GP">Guadeloupe</option>
                      <option value="GT">Guatemala</option>
                      <option value="GG">Guernsey</option>
                      <option value="GN">Guinea</option>
                      <option value="GW">Guinea-Bissau</option>
                      <option value="GY">Guyana</option>
                      <option value="HT">Haiti</option>
                      <option value="HM">Heard Island and McDonald Islands</option>
                      <option value="HN">Honduras</option>
                      <option value="HK">Hong Kong</option>
                      <option value="HU">Hungary</option>
                      <option value="IS">Iceland</option>
                      <option value="IN">India</option>
                      <option value="ID">Indonesia</option>
                      <option value="IR">Iran</option>
                      <option value="IQ">Iraq</option>
                      <option value="IM">Isle of Man</option>
                      <option value="IL">Israel</option>
                      <option value="IT">Italy</option>
                      <option value="CI">Ivory Coast</option>
                      <option value="JM">Jamaica</option>
                      <option value="JP">Japan</option>
                      <option value="JE">Jersey</option>
                      <option value="JO">Jordan</option>
                      <option value="KZ">Kazakhstan</option>
                      <option value="KE">Kenya</option>
                      <option value="KI">Kiribati</option>
                      <option value="KW">Kuwait</option>
                      <option value="KG">Kyrgyzstan</option>
                      <option value="LA">Laos</option>
                      <option value="LV">Latvia</option>
                      <option value="LB">Lebanon</option>
                      <option value="LS">Lesotho</option>
                      <option value="LR">Liberia</option>
                      <option value="LY">Libya</option>
                      <option value="LI">Liechtenstein</option>
                      <option value="LT">Lithuania</option>
                      <option value="LU">Luxembourg</option>
                      <option value="MO">Macao S.A.R., China</option>
                      <option value="MK">Macedonia</option>
                      <option value="MG">Madagascar</option>
                      <option value="MW">Malawi</option>
                      <option value="MY">Malaysia</option>
                      <option value="MV">Maldives</option>
                      <option value="ML">Mali</option>
                      <option value="MT">Malta</option>
                      <option value="MH">Marshall Islands</option>
                      <option value="MQ">Martinique</option>
                      <option value="MR">Mauritania</option>
                      <option value="MU">Mauritius</option>
                      <option value="YT">Mayotte</option>
                      <option value="MX">Mexico</option>
                      <option value="FM">Micronesia</option>
                      <option value="MD">Moldova</option>
                      <option value="MC">Monaco</option>
                      <option value="MN">Mongolia</option>
                      <option value="ME">Montenegro</option>
                      <option value="MS">Montserrat</option>
                      <option value="MA">Morocco</option>
                      <option value="MZ">Mozambique</option>
                      <option value="MM">Myanmar</option>
                      <option value="NA">Namibia</option>
                      <option value="NR">Nauru</option>
                      <option value="NP">Nepal</option>
                      <option value="NL">Netherlands</option>
                      <option value="AN">Netherlands Antilles</option>
                      <option value="NC">New Caledonia</option>
                      <option value="NZ">New Zealand</option>
                      <option value="NI">Nicaragua</option>
                      <option value="NE">Niger</option>
                      <option value="NG">Nigeria</option>
                      <option value="NU">Niue</option>
                      <option value="NF">Norfolk Island</option>
                      <option value="KP">North Korea</option>
                      <option value="NO">Norway</option>
                      <option value="OM">Oman</option>
                      <option value="PK">Pakistan</option>
                      <option value="PS">Palestinian Territory</option>
                      <option value="PA">Panama</option>
                      <option value="PG">Papua New Guinea</option>
                      <option value="PY">Paraguay</option>
                      <option value="PE">Peru</option>
                      <option value="PH">Philippines</option>
                      <option value="PN">Pitcairn</option>
                      <option value="PL">Poland</option>
                      <option value="PT">Portugal</option>
                      <option value="QA">Qatar</option>
                      <option value="IE">Republic of Ireland</option>
                      <option value="RE">Reunion</option>
                      <option value="RO">Romania</option>
                      <option value="RU">Russia</option>
                      <option value="RW">Rwanda</option>
                      <option value="ST">S&atilde;o Tom&eacute; and Pr&iacute;ncipe</option>
                      <option value="BL">Saint Barth&eacute;lemy</option>
                      <option value="SH">Saint Helena</option>
                      <option value="KN">Saint Kitts and Nevis</option>
                      <option value="LC">Saint Lucia</option>
                      <option value="SX">Saint Martin (Dutch part)</option>
                      <option value="MF">Saint Martin (French part)</option>
                      <option value="PM">Saint Pierre and Miquelon</option>
                      <option value="VC">Saint Vincent and the Grenadines</option>
                      <option value="SM">San Marino</option>
                      <option value="SA">Saudi Arabia</option>
                      <option value="SN">Senegal</option>
                      <option value="RS">Serbia</option>
                      <option value="SC">Seychelles</option>
                      <option value="SL">Sierra Leone</option>
                      <option value="SG">Singapore</option>
                      <option value="SK">Slovakia</option>
                      <option value="SI">Slovenia</option>
                      <option value="SB">Solomon Islands</option>
                      <option value="SO">Somalia</option>
                      <option value="ZA">South Africa</option>
                      <option value="GS">South Georgia/Sandwich Islands</option>
                      <option value="KR">South Korea</option>
                      <option value="SS">South Sudan</option>
                      <option value="ES">Spain</option>
                      <option value="LK">Sri Lanka</option>
                      <option value="SD">Sudan</option>
                      <option value="SR">Suriname</option>
                      <option value="SJ">Svalbard and Jan Mayen</option>
                      <option value="SZ">Swaziland</option>
                      <option value="SE">Sweden</option>
                      <option value="CH">Switzerland</option>
                      <option value="SY">Syria</option>
                      <option value="TW">Taiwan</option>
                      <option value="TJ">Tajikistan</option>
                      <option value="TZ">Tanzania</option>
                      <option value="TH">Thailand</option>
                      <option value="TL">Timor-Leste</option>
                      <option value="TG">Togo</option>
                      <option value="TK">Tokelau</option>
                      <option value="TO">Tonga</option>
                      <option value="TT">Trinidad and Tobago</option>
                      <option value="TN">Tunisia</option>
                      <option value="TR">Turkey</option>
                      <option value="TM">Turkmenistan</option>
                      <option value="TC">Turks and Caicos Islands</option>
                      <option value="TV">Tuvalu</option>
                      <option value="UG">Uganda</option>
                      <option value="UA">Ukraine</option>
                      <option value="AE">United Arab Emirates</option>
                      <option value="GB">United Kingdom (UK)</option>
                      <option value="US">United States (US)</option>
                      <option value="UY">Uruguay</option>
                      <option value="UZ">Uzbekistan</option>
                      <option value="VU">Vanuatu</option>
                      <option value="VA">Vatican</option>
                      <option value="VE">Venezuela</option>
                      <option value="VN">Vietnam</option>
                      <option value="WF">Wallis and Futuna</option>
                      <option value="EH">Western Sahara</option>
                      <option value="WS">Western Samoa</option>
                      <option value="YE">Yemen</option>
                      <option value="ZM">Zambia</option>
                      <option value="ZW">Zimbabwe</option>
                      
                      
                    </select>
                  </div>
                  </div>
                  <div className="imform-row">
                  <div className="imform-group">
                    <label>Company name</label>
                    <input type="text" 
                    name="company" 
                    id="company" 
                    value={company} 
                    onChange={event => setCompany(event.target.value)}
                    placeholder="Company Inc." 
                    />
                  </div>
                  <div className="imform-group">
                    <label>Industry</label>
                    <input type="text" 
                    name="industry" 
                    id="industry"
                      value={industry}
                      onChange={event => setIndustry(event.target.value)}
                    placeholder="Aviation/Medicine/Marketing/Retail" 
                   />
                  </div>
                  </div>
                  <div className="imform-row">
                  <div className="imform-group">
                    <label>Service required</label>
                    <select 
                    name="serviceRequired" 
                    value={serviceRequired} 
                    defaultValue="" 
                      onChange={e => setServiceRequired(e.target.value)} 
                    id="project-type">
                      <option value="">-- Select One --</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Website Design & Development">Website Design & Development</option>
                      <option value="Software Development">Software Development</option>
                      <option value="Blockchain Development">Blockchain Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="E-commerce Solutions">E-commerce Solutions</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Writing Services">Writing Services</option>
                      <option value="Audio Visual Production Services">Audio Visual Production Services</option>
                      <option value="Graphics Design">Graphics Design</option>
                      <option value="Digital Consultancy">Digital Consultancy</option>
                    </select>
                  </div>
                  <div className="imform-group">
                    <label>Expected turnaround</label>
                    <select 
                    name="estimatedTurnaround"  
                    defaultValue=""
                     value={estimatedTurnaround} 
                      onChange={e => setTurnaround(e.target.value)}
                    id="turnaround">
                      <option value="">-- Select One --</option>
                      <option value="Less than 3 Days">Less than 3 Days</option>
                      <option value="Within a Week">Within a Week</option>
                      <option value="7 to 15 Days">7 to 15 Days</option>
                      <option value="Within a Month">Within a Month</option>
                      <option value="1 to 3 Months">1 to 3 Months</option>
                    </select>
                  </div>
                  </div>
                  <div className="imform-group">
                    <label>Estimated budget</label>
                    <input type="text"
                    name="budget" 
                    id="budget"
                    value={budget}
                    onChange={event => setBudget(event.target.value)} 
                    placeholder="e.g. ₦500,000 – ₦1,000,000"
                    />
                  </div>
                
                  <div className="imform-group">
                    <label>Project description</label>
                    <textarea 
                    name="description" 
                    id="additional-notes" 
                    cols="30" 
                    rows="8"
                    value={description}
                    onChange={event => setDescription(event.target.value)}
                    placeholder="What are you trying to build, and what does success look like?"
                    >
                    </textarea>
                  </div>
               
                  <button disabled={loading} type="submit" className="img-btn img-btn--brand imform-submit">
                    {loading ? 'Sending…' : 'Request quote'}
                  </button>

                  <input type="hidden" name="prefix" value="" />
                </form>
              </div>

              <div className="imform-side">
                <h4>What happens next</h4>
                <ol>
                  <li>We review your project details and service needs.</li>
                  <li>You'll hear back from our team with a scoped quote and realistic timeline.</li>
                  <li>If it's a fit, we schedule a kickoff call to start discovery.</li>
                </ol>
              </div>
      </div>
    </div>
  </section>
</div>
    );

    };

export default Quote;