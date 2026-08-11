
"use client"
import { useState } from "react"
import { Search, Bus, MapPin, Clock, ArrowRight, Info } from "lucide-react"

  const busRoutes = [
  {
    Bus: "Achim Paribahan \n(অছিম পরিবহন)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Jamuna Future Park ⇄ Bashundhara ⇄ Nadda ⇄ Notun Bazar ⇄ Bashtola ⇄ Shahjadpur ⇄ Uttar Badda ⇄ Badda – Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter  Type: Semi-Sitting Service (Check System)\n Time: 6 AM - 12 PM",
  },
  {
    Bus: "Active Paribahan Bus  \n(এক্টিভ পরিবহন)",
    Information:
      "Route: Shia Masjid ⇄ Adabor ⇄ Shyamoli ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Sony Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewrapara ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Agradut Bus  \n(অগ্রদূত)",
    Information:
      "Route: Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Zia Uddyan ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Bashtola ⇄ Shahjadpur ⇄ Uttar Badda ⇄ Notun Bazar",
  },
  {
    Bus: "Airport Bangabandhu Avenue \n(এয়ারপোর্ট বঙ্গবন্ধু এভিনিউ ট্রান্সপোর্ট)",
    Information:
      "Route: Fulbaria ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Azmeri Glory Bus  \n(আজমেরী গ্লোরী)",
    Information:
      "Route: Sadarghat ⇄ Ray Saheb Bazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Nabisco ⇄ Mohakhali ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Konabari ⇄ Chandra",
  },
  {
    Bus: "Ajmi Bus  \n(আজমী বাস)",
    Information:
      "Route: Dhamrai ⇄ Savar ⇄ Hemayetpur ⇄ Aminbazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ City College ⇄ New Market ⇄ Nilkhet ⇄ Azimpur ⇄ Bakshi Bazar ⇄ Gulistan ⇄ Chittagong Road",
  },
  {
    Bus: "Akash Bus  \n(আকাশ বাস)",
    Information:
      "Route: Kadamtali ⇄ Keraniganj ⇄ Babubazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi",
  },
  {
    Bus: "Akik Bus  \n(আকিক বাস)",
    Information:
      "Route: Ansar Camp ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Jamuna Future Park ⇄ Bashundhara ⇄ Nadda ⇄ Notun Bazar ⇄ Bashtola ⇄ Shahjadpur ⇄ Uttar Badda",
  },
  {
    Bus: "Al Makka Bus  \n(আল মক্কা বাস)",
    Information:
      "Route: Motijheel – Gulistan – GPO – Paltan – Kakrail – Shantinagar – Malibagh Moor – Mouchak – Mogbazar – Nabisco – Mohakhali – Chairman Bari – Kakali – Banani – ECB Square – Kalshi – Purobi – Mirpur 10 – Mirpur 2 – Mirpur 1",
  },
  {
    Bus: "Al Madina Plus One Bus  \n(আল মনিদা প্লাস ওয়ান)",
    Information:
      "Route: Nandan Park ⇄ Zirani Bazar ⇄ Baipayl ⇄ Nobinagar ⇄ Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel ⇄ Kamalapur",
  },
  {
    Bus: "Alif Bus  \n(আলিফ বাস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cenema Hall ⇄ Mirpur 1 ⇄ Mazar Road ⇄ Konabari ⇄ Rupnagar ⇄ Beribadh ⇄ Birulia ⇄ Ashulia ⇄ Zirabo ⇄ Fantasy Kingdom ⇄ Dhaka EPZ",
  },
  {
    Bus: "Alif Bus  \n(আলিফ বাস)",
    Information:
      "Route: Shia Mosque  ⇄ Mohammadpur ⇄ Japan Garden City ⇄ Adabor ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Zia Uddyan ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree",
  },
  {
    Bus: "Alif Bus  \n(আলিফ বাস)",
    Information:
      "Route: Mirpur 1 ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree",
  },
  {
    Bus: "Alif Bus  \n(আলিফ বাস)",
    Information:
      "Route: Japan Garden City ⇄ Ring Road ⇄ Adabor ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Zia Uddyan ⇄ Bijoy Sarani ⇄ Old Airport ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ kakali ⇄ Banani ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Anabil Super   \n(অনাবিল সুপার)",
    Information:
      "Route: Sign Board ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola -⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Gazipur Chourasta Type: Sitting Service (Check System)",
  },
  {
    Bus: "Arnob Bus  \n(অরনব বাস)",
    Information:
      "Route: Hemayetpur – Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Zia Uddyan ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter",
  },
  {
    Bus: "Ashirbad Pahibahan   \n(আশীর্বাদ পরিবহন)",
    Information:
      "Route: Duaripara ⇄ Rupnagar Abashik ⇄ Shiyal Bari ⇄ Proshika Moor ⇄ Mirpur 2 ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Shukrabad ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ City College ⇄ New Market ⇄ Nilkhet ⇄ Azimpur",
  },
  {
    Bus: "Ashulia Classic   \n(আশুলিয়া ক্লাসিক বাস)",
    Information:
      "Route: Nobinagar ⇄ Baipayl ⇄ Jamgora ⇄ Fantasy Kingdom ⇄ Zirabo ⇄ Ashulia Bazar ⇄ Kamarpara ⇄ Abdullahpur ⇄ House Building ⇄ Azampur ⇄ Rajlakshmi ⇄ Jashimuddin (Uttara) ⇄ Airport ⇄ Khilkhet ⇄ Kuril Bishwa Road ⇄ Shewra ⇄ MES ⇄ Kakali ⇄ Banani ⇄ Chairman Bari ⇄ Mohakhali ⇄ Nabisco ⇄ Sat rasta",
  },
  {
    Bus: "Asmani Bus  \n(আসমানী বাস)",
    Information:
      "Route: Dhour ⇄ Abdullahpur ⇄ House Building ⇄ Azampur ⇄ Rajlakshmi ⇄ Jashimuddin (Uttara) ⇄ Airport ⇄ Khilkhet ⇄ Kuril Bishwa Road ⇄ Jamuna Future Park ⇄ Bashundhara ⇄ Nadda ⇄ Notun Bazar ⇄ Bashtola ⇄ Shahjadpur ⇄ Uttar Badda ⇄ Badda ⇄ Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter ⇄ Tarabo ⇄ Madanpur",
  },
  {
    Bus: "ATCL Bus  \n(এটিসিএল বাস)",
    Information:
      "Route: Mohammadpur Bus Stand ⇄ Asad Gate ⇄ Shukrabad ⇄ Kalabagan City College ⇄ Science Lab – Katabon ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Arambagh Notre Dame College",
  },
  {
    Bus: "Ayat Bus  \n(আয়াত বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Mogbazar ⇄ Mouchak ⇄ Malibagh Moor ⇄ Rajarbag ⇄ Kamalapur Type: Semi-Sitting Service",
  },
  {
    Bus: "Bahon Bus  \n(বাহন বাস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Bangla College ⇄ Technical ⇄ Darussalam ⇄ Kallyanpur ⇄ Shyamoli ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 Kalabagan ⇄ Science Lab ⇄ Katabon ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ Dainik Bangla Moor ⇄ Motijheel ⇄ Arambagh ⇄ Kamlapur – Mugdapara ⇄ Bashabo ⇄ Khilgaon Type: Semi-Sitting Service (Check System) \nTime: 6 AM - 11 PM",
  },
  {
    Bus: "Baishakhi Bus \n (বৈশাখী বাস)",
    Information:
      "Route: Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Bashtola ⇄ Uttar Badda ⇄ Notun Bazar",
  },
  {
    Bus: "Balaka Bus \n (বলাকা বাস)",
    Information:
      "Route: Sayedabad ⇄ Manik Nagar ⇄ TT Para – Kamalapur ⇄ Malibagh Moor ⇄ Mouchak ⇄ Mogbazar ⇄ Satrasta ⇄ Nabisco ⇄ Mohakhali ⇄ Chairman Bari ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Gazipur Chourasta  Type: Semi-Sitting Service",
  },
  {
    Bus: "Basumati  \n (বাসুমতি বাস)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Manik Mia Avenue ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Naya Bazar ⇄ Babubazar ⇄ Keraniganj ⇄ Maowa",
  },
  {
    Bus: "Basumati Transport  \n (বাসুমতি ট্রান্সপোর্ট)",
    Information:
      "Route: Gabtoli – Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Chourasta",
  },
  {
    Bus: "Best Satabdi \n (বেষ্ট শতাব্দী এসি বাস)",
    Information:
      "Route: Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Khamar Bari ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Diabari  Type: Sitting, AC Bus",
  },
  {
    Bus: "Best Transport  \n (বেষ্ট ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel ⇄ Ittefaq Moor ⇄ Sayedabad ⇄ Jatrabari",
  },
  {
    Bus: "Bhuiyan Paribahan  \n (ভূঁইয়া পরিবহন)",
    Information:
      "Route: Japan Garden City ⇄ Ring Road ⇄ Adabor ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Zia Uddyan ⇄ Bijoy Sarani ⇄ Old Airport ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Kakali ⇄ Banani ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Bihanga Bus \n (বিহাঙ্গা বাস)",
    Information:
      "Route: Mirpur 12 ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan Bridge ⇄ Gulshan 1 ⇄ Badda ⇄ Notun Bazar",
  },
  {
    Bus: "Bikalpa  Auto Service \n (বিকল্প বাস অটো সার্ভিস)",
    Information:
      "Route: Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 1 ⇄ Kazipara ⇄ Shewrapara – Taltola – Agargaon – Bijoy Sarani – Farmgate – Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel",
  },
  {
    Bus: "Bikalpa  City Super Service \n (বিকল্প বাস সিটি সুপার সার্ভিস)",
    Information:
      "Route: Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara – Taltola ⇄ Agargaon ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ City College ⇄ New Market ⇄ Nilkhet ⇄ Azimpur – Dhakeshwari",
  },
  {
    Bus: "Bikash Bus \n (বিকাশ বাস)",
    Information:
      "Route: Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Khamar Bari ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Abdullahpur ⇄ Kamarpara",
  },
  {
    Bus: "Bikash Paribahan  \n (বিকাশ পরিবহন বাস)",
    Information:
      "Route: Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Khamar Bari ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Kamarpara –",
  },
  {
    Bus: "Bondhu Paribahan  \n (বন্ধু পরিবহন বাস)",
    Information:
      "Route: Gulistan ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar",
  },
  {
    Bus: "Borak Bus \n (বোরাক বাস)",
    Information: "Route: Palashi ⇄ Meghna Ghat",
  },
  {
    Bus: "Bashumoti Bus \n (বসুমতি বাস)",
    Information:
      "Route: Gazipur Chourasta ⇄ Tongi ⇄ Airport ⇄ Khilkhet ⇄ Kalshi Pallabi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Mirpur 1 ⇄ Gabtoli",
  },
  {
    Bus: "Brihottor Mirpur  \n (বৃহত্তর মিরপুর বাস)",
    Information: "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Gabtoli ⇄ Amin Bazar ⇄ Savar ⇄ Nobinagar Chandra",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Madanpur ⇄ Kanchpur ⇄ Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar",
  },
  {
    Bus: "BRTC \n (বি আর টিসি বাস)",
    Information:
      "Route: Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Kakali ⇄ Banani ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari – Asad Gate – College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Baipayl ⇄ Zirani Bazar ⇄ Chandra",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Mohammadpur ⇄ Asad Gate ⇄ Khamar Bari -⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Kamalapur ⇄ Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Vulta ⇄ Kanchan Bridge ⇄ Nila Market ⇄ 300 Feet ⇄ Bashundhara (300 Feet Gate) ⇄ Kuril Bishwa Road",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel",
  },
  {
    Bus: "BRTC Bus \n (বি আর টিসি বাস)",
    Information:
      "Route: Gabtoli ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Gazipur Chourasta",
  },
  {
    Bus: "BRTC Articulated Bus \n (বি আর টিসি আরটিকুলেটেড বাস)",
    Information:
      "Route: Balughat ⇄ Cantonment ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Bangla Motor ⇄ Shahbag ⇄ Paltan ⇄ Gulistan ⇄ Motijheel",
  },
  {
    Bus: "Cantonment Bus \n (ক্যান্টনমেন্ট বাস সার্ভিস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cinema Hall ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar",
  },
  {
    Bus: "Cantonment Mini Service  \n (ক্যান্টনমেন্ট মিনি বাস সার্ভিস)",
    Information: "Route: Mirpur 14 ⇄ Kachukhet ⇄ Sainik Club ⇄ Kakali ⇄ Banani ⇄ Mohakhali",
  },
  {
    Bus: "Champion Bus \n (চ্যাম্পিয়ন বাস)",
    Information:
      "Route: Vashantek ⇄ Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cenema Hall ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Gabtoli",
  },
  {
    Bus: "City Link Bus \n (সিটি লিংক বাস)",
    Information:
      "Route: Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bata Signal ⇄ Science Lab ⇄ City College ⇄ Jigatola ⇄ Dhanmondi 15 ⇄ Star Kabab ⇄ Shankar ⇄ Mohammadpur ⇄ Bosila ⇄ Ghatar Char",
  },
  {
    Bus: "D Link Bus \n (ডি লিংক বাস)",
    Information:
      "Route: Fulbaria ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Dhamra",
  },
  {
    Bus: "D One Transport Bus \n (ডি ওয়ান বাস)",
    Information:
      "Route: Motijheel ⇄ Dainik Bangla Moor ⇄ Paltan ⇄ Press Club ⇄ Matsya Bhaban ⇄ High Court ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Nobinagar ⇄ Dhamrai ⇄ Kalampur",
  },
  {
    Bus: "Deepan Bus \n (দিপান বাস)",
    Information:
      "Route: Tajmahal Road ⇄ Shankar ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Shahbag ⇄ Matsya Bhaban ⇄ Paltan ⇄ Gulistan ⇄ Motijheel ⇄ Arambagh",
  },
  {
    Bus: "Desh Bangla Bus \n (দেশ বাংলা বাস)",
    Information:
      "Route: Postagola ⇄ Dholairpar ⇄ Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Chourasta ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Kamarpara",
  },
  {
    Bus: "Dewan Bus \n (দেওয়ান বাস)",
    Information:
      "Route: Azimpur ⇄ Eden College ⇄ Nilkhet ⇄ New Market ⇄ Science Lab ⇄ City College ⇄ Science Lab ⇄ Katabon ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda ⇄ Badda Link Road ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road",
  },
  {
    Bus: "Dhakar Chaka Bus \n (ঢাকার চাকা বাস)",
    Information: "Route: Police Plaza ⇄ Gulshan 1 ⇄ Gulshan 2  Type: Sitting Service (Ticket System)",
  },
  {
    Bus: "Dhakar Chaka Bus \n (ঢাকার চাকা বাস)",
    Information: "Route: Banani ⇄ Gulshan 2 ⇄ Notun Bazar  Type: Sitting Service (Ticket System)",
  },
  {
    Bus: "Dhaka Metro Service  \n (ঢাকার মেট্রো সার্ভিস বাস)",
    Information:
      "Route: Mirpur 1 ⇄ Kallyanpur ⇄ Shyamoli ⇄ Asad Gate ⇄ Shukrabad Kalabagan ⇄ Science Lab ⇄ New Market ⇄ Nilkhet ⇄ Azimpur",
  },
  {
    Bus: "Dhaka Paribahan  \n (ঢাকা পরিবহন বাস)",
    Information: "Route: Gulistan ⇄ Shahbag ⇄ Farmgate ⇄ Banani ⇄ Uttara ⇄ Gazipur ⇄ Shib Bari",
  },
  {
    Bus: "Dipon \n (দিপোন বাস)",
    Information:
      "Route: Tajmahal Road ⇄ Salimullah Road ⇄ Jakir Hossen Road ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ Baitul Mukarram ⇄ Gulistan ⇄ Motijheel ⇄ Arambagh",
  },
  {
    Bus: "Dip Paribahan  \n (দ্বীপ পরিবহন বাস)",
    Information:
      "Route: Azimpur ⇄ City College ⇄ Kolabagan ⇄ Panthopoth ⇄ Karwan Bazar ⇄ Nabisco ⇄ Gulshan Link Road ⇄ Gulshan 1 ⇄ Kuril Bissho Road",
  },
  {
    Bus: "Dishari Bus \n (দিসারি বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Naya Bazar ⇄ Babubazar ⇄ Keraniganj",
  },
  {
    Bus: "Elite Bus \n (এলিট বাস)",
    Information:
      "Route: Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Kalshi ⇄ Kuril Bishwa Road ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi House Building ⇄ Abdullahpur",
  },
  {
    Bus: "ETC Bus \n (ইটিসি বাস)",
    Information:
      "Route: Golap Shah Mazar ⇄ Shahbag ⇄ Bangla Motor ⇄ Farmgate ⇄ Agargaon ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Pallabi ⇄ Mirpur 12",
  },
  {
    Bus: "ETC Transport  \n (ইটিসি ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari ⇄ Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Mirpur 12  Type: Sitting Service",
  },
  {
    Bus: "Everest Paribahan  \n (এভারেস্ট পরিবহন বাস)",
    Information: "Route: Rupnagar Abashik ⇄ Mirpur 2 ⇄ Mirpur 1 ⇄ Khamar Bari Farmgate ⇄ Gulistan ⇄ Keraniganj",
  },
  {
    Bus: "Falgun Art Transport \n (ফাল্গুন আর্ট ট্রান্সপোর্ট প্রাইভেট লিমিটেড বাস)",
    Information:
      "Route: Azimpur ⇄ Nilkhet ⇄ New Market ⇄ Science Lab ⇄ Bata Signal ⇄ Katabon ⇄ Shahbag ⇄ Motso Vobon ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagg Mor ⇄ Mouchak ⇄ Malibagh Rail Gate ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Madhya Badda ⇄ Badda ⇄ Shahjadpur ⇄ Natun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bissho Road ⇄ Khilkhet ⇄ Airport ⇄ Rajlakshmi ⇄ Uttara House Building",
  },
  {
    Bus: "First Ten Bus \n (ফার্স্ট টেন বাস)",
    Information:
      "Route: Vashantek ⇄ Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cenema Hall ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Gabtoli",
  },
  {
    Bus: "FTCL Bus \n (এফটিসিএল বাস)",
    Information:
      "Route: Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Sayedabad ⇄ Janapath Moor ⇄ Jatrabari ⇄ Shonir Akhra ⇄ Rayerbag ⇄ Matuail ⇄ Sign Board ⇄ Chittagong Road",
  },
  {
    Bus: "FTCL Bus \n (এফটিসিএল বাস)",
    Information:
      "Route: Mohammadpur ⇄ Shankar ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Shahbag ⇄ Matsya Bhaban ⇄ Paltan ⇄ Gulistan ⇄ Motijheel ⇄ Arambagh",
  },
  {
    Bus: "Gazipur Paribahan  \n (গাজীপুর পরিবহন বাস)",
    Information:
      "Route: Motijheel ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Mogbazar ⇄ Nabisco ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Kakali ⇄ Banani ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Chourasta ⇄ Shib Bari  Type: Half-Sitting Service",
  },
  {
    Bus: "Grameen Bus \n (গ্রামীণ বাস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cinema Hall ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Gabtoli",
  },
  {
    Bus: "Grameen Suveccha  \n (গ্রামীণ শুভেচ্ছা বাস)",
    Information:
      "Route: Fulbaria ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "Green Anabil  \n (গ্রীন অনাবিল বাস)",
    Information:
      "Route: Chashara ⇄ Shibu Market ⇄ Jalkuri ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Gazipur Chourasta  Type: Half Sitting Service",
  },
  {
    Bus: "Green Dhaka  \n (গ্রীন ঢাকা বাস)",
    Information:
      "Route: Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur  Type: Sitting Service (Ticket System)",
  },
  {
    Bus: "Gulshan Chaka  \n (গুলশান চাকা বাস)",
    Information: "Route: Banani ⇄ Gulshan 2 ⇄ Notun Bazar  Type: Sitting Service (Ticket System)",
  },
  {
    Bus: "Hazi Transport  \n (হাজি ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel",
  },
  {
    Bus: "Himachal Bus \n (হিমাচল বাস)",
    Information:
      "Route: Mirpur Sony Cinema Hall ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Mohakhali ⇄ Gulshan 1 ⇄ Badda ⇄ Rampura Bridge ⇄ Rampura Bazar ⇄ Khilgaon Khidma Hospital",
  },
  {
    Bus: "Himachal Suveccha  \n (হিমাচল শুভেচ্ছা বাস)",
    Information:
      "Route: Metro Hall ⇄ Chashara ⇄ Shibu Market ⇄ Jalkuri ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Janapath Moor ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate Bijoy Sarani ⇄ Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi Pallabi ⇄ Mirpur 12",
  },
  {
    Bus: "Himalay Bus \n (হিমালয় বাস)",
    Information:
      "Route: Madanpur ⇄ Jatrabari ⇄ Bangladesh Bank ⇄ Mogbazar Mohakhali ⇄ Tongi  Type: Half-Sitting Service",
  },
  {
    Bus: "Itihash Bus \n (ইতিহাস বাস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cinema Hall Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Nobinagar Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "J M Super Paribahan  \n (জে এম সুপার পরিবহন বাস)",
    Information:
      "Route: Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi",
  },
  {
    Bus: "Jabale Noor Paribahan  \n (জাবালে নুর পরিবহন বাস)",
    Information:
      "Route: Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Kalshi ⇄ Kuril Bishwa Road ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi House Building ⇄ Abdullahpur  Type: Half-Sitting Service",
  },
  {
    Bus: "Jabale Noor Paribahan  \n (জাবালে নুর পরিবহন বাস)",
    Information:
      "Route: Gabtoli ⇄ Mirpur 1 ⇄ Mirpur 10 ⇄ Kalshi ⇄ Kuril Flyover ⇄ Notun Bazar  Type: Half-Sitting Service",
  },
  {
    Bus: "Janjabil Bus \n (জানযাবিল বাস)",
    Information:
      "Route: Gabtoli ⇄ Beribadh Tin Rastar Moor ⇄ Rayer Bazar ⇄ Sikder Medical College ⇄ Hazaribag ⇄ Nawabganj ⇄ Kamrangirchar ⇄ Showari Ghat ⇄ Mitford Ghat ⇄ Babubazar",
  },
  {
    Bus: "Kamal Plus Paribahan  \n (কামাল প্লাস পরিবহন বাস)",
    Information:
      "Route: Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ Science Lab ⇄ City College ⇄ Jigatola ⇄ Dhanmondi 15 ⇄ Star Kabab ⇄ Shankar ⇄ Mohammadpur ⇄ Ghatar Char",
  },
  {
    Bus: "Kanak Bus \n (কনক বাস)",
    Information:
      "Route: Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdulla",
  },
  {
    Bus: "Khajababa Bus \n (খাজা বাবা বাস)",
    Information:
      "Route: Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari ⇄ Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Mirpur 12",
  },
  {
    Bus: "Kironmala Paribahan  \n (কিরণমালা বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Rupnagar ⇄ Birulia ⇄ Ashulia ⇄ Zirabo ⇄ Narshinghapur ⇄ Sura Bari ⇄ Kashimpur ⇄ Jarun ⇄ Konabari  Type: Semi-Sitting Service",
  },
  {
    Bus: "Labbayek Bus \n (লাব্বাইক বাস)",
    Information:
      "Route: Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Mogbazar ⇄ Mouchak ⇄ Malibagh Moor ⇄ Rajarbag ⇄ Khilgaon Flyover ⇄ Bashabo ⇄ Mugdapara ⇄ Manik Nagar ⇄ Golapbag Chourasta ⇄ Sayedabad ⇄ Janapath Moor ⇄ Jatrabari ⇄ Kazla ⇄ Shonir Akhra ⇄ Rayerbag ⇄ Matuail ⇄ Sign Board  Type: Sitting Service (Check System)",
  },
  {
    Bus: "Lal Sabuj (AC) Bus \n (লাল সবুজ এসি বাস)",
    Information:
      "Route: Nandan Park ⇄ Zirani Bazar ⇄ Baipayl ⇄ Nobinagar ⇄ Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel  Type: AC Bus, Sitting Service",
  },
  {
    Bus: "Lams Paribahan  \n (লামস পরিবহন বাস)",
    Information:
      "Route: Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 1 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ Dainik Bangla Moor ⇄ Motijheel",
  },
  {
    Bus: "Malancha Bus \n (মালঞ্চ বাস)",
    Information:
      "Route: Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Dayaganj ⇄ Dhupkhola",
  },
  {
    Bus: "Manjil Express \n (মাঞ্জিল এক্সপ্রেস বাস)",
    Information:
      "Route: Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Malibagh Moor ⇄ Mouchak ⇄ Mogbazar ⇄ Satrasta ⇄ Nabisco ⇄ Mohakhali ⇄ Chairman Bari ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur Time: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "Meghla Transport  \n (মেঘলা ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Kalabagan ⇄ Science Lab ⇄ Katabon ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Sayedabad ⇄ Jatrabari ⇄ Shonir Akhra ⇄ Sign Board ⇄ Kanchpur ⇄ Vulta",
  },
  {
    Bus: "Meshkat Bus \n (মেসকাত বাস)",
    Information:
      "Route: Mohammadpur ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ Paltan ⇄ Dainik Bangla Moor ⇄ Motijheel ⇄ Ittefaq Moor Sayedabad ⇄ Jatrabari ⇄ Shanir Akhra ⇄ Rayerbag ⇄ Matuail ⇄ Sign Board ⇄ Chittagong Road",
  },
  {
    Bus: "Midline Bus \n (মিডলাইন বাস)",
    Information:
      "Route: Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ Gulistan ⇄ Motijheel ⇄ Arambagh ⇄ Kamalapur ⇄ Bashabo ⇄ Khilgaon Type: Semi-Sitting Service (Check System) \nTime: 6:00 AM – 11:00 PM",
  },
  {
    Bus: "Mirpur Metro Services  \n (মিরপুর মেট্রো সার্ভিস বাস)",
    Information:
      "Route: Azimpur ⇄ Nilkhet ⇄ New Market ⇄ Science Lab ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Bangla College ⇄ Tolarbag ⇄ Ansar Camp ⇄ Mirpur 1",
  },
  {
    Bus: "Mirpur Link  \n (মিরপুর লিংক বাস)",
    Information:
      "Route: ECB Square ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara Shewrapara ⇄ Agargaon ⇄ Khamar Bari ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ City College ⇄ New Market Nilkhet ⇄ Azimpur",
  },
  {
    Bus: "Mirpur Mission  \n (মিরপুর মিশন বাস)",
    Information: "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Khamar Bari ⇄ Farmgate ⇄ Press Club ⇄ Motijheel",
  },
  {
    Bus: "Mirpur Transport Service  \n (মিরপুর ট্রান্সপোর্ট সার্ভিস বাস)",
    Information:
      "Route: Gulistan ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari ⇄ Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Mirpur 12",
  },
  {
    Bus: "Mirpur United Service  \n (মিরপুর ইউনাইটেড সার্ভিস বাস)",
    Information:
      "Route: Sadarghat ⇄- Ray Saheb Bazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari ⇄ Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Mirpur 12",
  },
  {
    Bus: "MM Lovely  \n (এম এম লাভলী বাস)",
    Information:
      "Route: Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical -⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Mogbazar ⇄ Mouchak ⇄ Malibagh Moor ⇄ Rajarbag ⇄ Khilgaon Flyover ⇄ Bashabo ⇄ Mugdapara ⇄ Manik Nagar ⇄ Golapbag Chourasta ⇄ Sayedabad ⇄ Janapath Moor ⇄ Jatrabari ⇄ Kazla ⇄ Shonir Akhra ⇄ Rayerbag ⇄ Matuail ⇄ Sign Board  Type: Sitting Service (Check System)",
  },
  {
    Bus: "Modhumita Bus \n (মধুমিতা বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter",
  },
  {
    Bus: "Mohona Bus \n (মোহনা বাস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cinema Hall ⇄ Mirpur 1 ⇄ Mazar Road ⇄ Konabari ⇄ Rupnagar ⇄ Beribadh ⇄ Birulia ⇄ Ashulia ⇄ Zirabo ⇄ Fantasy Kingdom",
  },
  {
    Bus: "Moitri Bus \n (মৈত্রী বাস)",
    Information:
      "Route: Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel ⇄ Arambagh",
  },
  {
    Bus: "Moumita Bus \n (মৌমিতা বাস)",
    Information:
      "Route: Chashara ⇄ Shibu Market ⇄ Jalkuri ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur – Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "MTCL-2 Bus \n (এমটিসিএল ২ বাস)",
    Information:
      "Route: Mohammadpur ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Shukrabad ⇄ Kalabagan ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban – High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel ⇄ Arambagh Kingdom",
  },
  {
    Bus: "Nur E Makka  \n (নূর এ মক্কা বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Jamuna Future Park ⇄ Bashundhara ⇄ Nadda ⇄ Notun Bazar ⇄ Bashtola ⇄ Shahjadpur ⇄ Uttar Badda ⇄ Badda ⇄ Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Rampura Bazar ⇄ Hazipara ⇄ Malibagh Railgate Type: Sitting Service (Check System) \nTime: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "Nabakali \n (নবকালি বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Shukrabad ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ Science Lab ⇄ Katabon ⇄ Shahbag ⇄ High Court ⇄ Fulbaria ⇄ Naya Bazar ⇄ Babubazar ⇄ Keraniganj",
  },
  {
    Bus: "New Vision  \n (নিউ ভিশন বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ Dainik Bangla Moor ⇄ Motijheel",
  },
  {
    Bus: "Nilachol  \n (নিলাচল বাস)",
    Information:
      "Route: Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Nobinagar ⇄ Manikganj ⇄ Paturia",
  },
  {
    Bus: "Nishorgo \n \n (নিসর্গ বাস)",
    Information:
      "Route: Mirpur 14 Bus Stand ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Asad Gate ⇄ Shyamoli ⇄ Mohammadpur ⇄ Shankar ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ Science Lab ⇄ Dhaka College ⇄ New Market ⇄ Nilkhet ⇄ Eden College ⇄ Azimpur",
  },
  {
    Bus: "Omama International \n (ওমামা ইন্টারন্যাশনাল বাস)",
    Information:
      "Route: Motijheel ⇄ Dainik Bangla Moor ⇄ Paltan ⇄ Press Club ⇄ Matsya Bhaban ⇄ High Court ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Jahangir Gate ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport Time: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "One Transport \n (ওয়ান ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Nandan Park ⇄ Zirani Bazar ⇄ Baipayl ⇄ Nobinagar ⇄ Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel",
  },
  {
    Bus: "Pallabi Local Service \n (পল্লবী লোকাল সার্ভিস বাস)",
    Information:
      "Route: Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Technical ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Chalantika Moor ⇄ Mirpur 6 ⇄ Mirpur 11 ⇄ Mirpur 12 Time: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "Pallabi Super \n (পল্লবী সুপার বাস)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Kamarpara",
  },
  {
    Bus: "Paristhan \n (পরিস্থান বাস)",
    Information:
      "Route: Bosila ⇄ Mohammadpur ⇄ Asad Gate ⇄ College Gate ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Bangla College ⇄ Tolarbag ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Power Paribahan \n (পাওয়ার পরিবহন বাস)",
    Information:
      "Route: Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cinema Hall ⇄ Mirpur 1 ⇄ Mazar Road ⇄ Konabari ⇄ Rupnagar ⇄ Beribadh ⇄ Birulia ⇄ Ashulia ⇄ Zirabo ⇄ Narshinghapur ⇄ Sura Bari ⇄ Kashimpur ⇄ Jarun ⇄ Konabari",
  },
  {
    Bus: "Prattay \n (প্রত্যয় বাস)",
    Information:
      "Route: Gabtoli ⇄ Beribadh Tin Rastar Moor ⇄ Rayer Bazar ⇄ Sikder Medical College ⇄ Hazaribag ⇄ Nawabganj ⇄ Kamrangirchar ⇄ Showari Ghat ⇄ Mitford Ghat ⇄ Babubazar",
  },
  {
    Bus: "Prochesta \n (প্রচেষ্টা বাস)",
    Information:
      "Route: Maowa ⇄ Keraniganj ⇄ Babubazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Projapati \n (প্রজাপতি বাস)",
    Information:
      "Route: Bosila ⇄ Mohammadpur ⇄ Asad Gate ⇄ College Gate ⇄ Shyamoli ⇄ Kallyanpur – Darussalam ⇄ Technical ⇄ Bangla College ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Mirpur 2 Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ House Building ⇄ Abdullahpur ⇄ Kamarpara",
  },
  {
    Bus: "Provati Banasree \n (প্রভাতী বনশ্রী বাস)",
    Information:
      "Route: Fulbaria ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mogbazar ⇄ Satrasta ⇄ Nabisco ⇄ Mohakhali ⇄ Chairman Bari ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Chourasta ⇄ Joydebpur ⇄ Sreepur ⇄ Baromi",
  },
  {
    Bus: "Purbachol Logistics and Transport \n (পূর্বাচল লজিস্টিকস বাস)",
    Information:
      "Route: Vashantek ⇄ Mirpur 14 ⇄ Mirpur 10 ⇄ Mirpur 2 ⇄ Sony Cinema Hall ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "Raida \n (রাইদা বাস)",
    Information:
      "Route: Postagola ⇄ Jurain ⇄ Dholairpar ⇄ Jatrabari ⇄ Janapath Moor ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Railgate ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ MerulBadda ⇄ Uttar Badda ⇄  Badda Link Road ⇄  Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Chourasta ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄   ⇄ Azampur ⇄ House Building ⇄ Dia Bari Type: Sitting Service (Check System) \nTime: 6:00 AM – 11:00 PM",
  },
  {
    Bus: "Raja City \n Dhaka (রাজা সিটি বাস)",
    Information:
      "Route:  Postagola ⇄ Jurain ⇄ Dayaganj ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Shahbag ⇄ Bata Signal ⇄ Science Lab ⇄ City College ⇄ Jigatola ⇄ Dhanmondi 15 ⇄ Star Kabab ⇄ Shankar ⇄ Mohammadpur ⇄ Bosila ⇄ Ghatar Char",
  },
  {
    Bus: "Rajanigandha \n Dhaka (রজনীগন্ধা বাস)",
    Information:
      "Route:  Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari -⇄ Sayedabad ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Shahbag ⇄ Bata Signal ⇄ Science Lab ⇄ Jigatola ⇄ Dhanmondi 15 ⇄ Star Kabab ⇄ Shankar ⇄ Mohammadpur",
  },
  {
    Bus: "Rajdhani Super \n Dhaka (রাজধানী বাস)",
    Information:
      "Route:  Hemayetpur ⇄ Gabtoli ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Jamuna Future Park ⇄ Bashundhara ⇄ Nadda ⇄ Notun Bazar ⇄ Bashtola ⇄ Shahjadpur ⇄ Uttar Badda ⇄ Badda ⇄ Madhya Badda ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter",
  },
  {
    Bus: "Ramjan \n Dhaka (রমযান বাস)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter",
  },
  {
    Bus: "Robrob \n Dhaka ( রবরব বাস)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Banani ⇄ Kakali ⇄ Gulshan 2 ⇄ Gulshan 1 ⇄ Badda Link Road ⇄ Merul ⇄ Rampura Bridge ⇄ Banasree",
  },
  {
    Bus: "Rois \n Dhaka (রাইস বাস)",
    Information:
      "Route: Mirpur Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Agargaon ⇄ Mohakhali ⇄ Gulshan 1 ⇄ Badda ⇄ Rampura Bridge ⇄ Banasree",
  },
  {
    Bus: "Rongdhonu Express \n Dhaka (রংধনু এক্সপ্রেস বাস)",
    Information:
      "Route: Adabor ⇄ Mohammadpur ⇄ Shia Mosque ⇄ Shyamoli ⇄ College Gate ⇄ Asad Gate ⇄ Kalabagan ⇄ Science Lab ⇄ Katabon ⇄ Bata Signal ⇄ Shahbag ⇄ Kakrail ⇄ Fakirapul ⇄ Motijheel ⇄ Dayaganj ⇄ Postagola",
  },
  {
    Bus: "Runway Express \n Dhaka (রানওয়ে এক্সপ্রেস বাস)",
    Information:
      "Route:  Keraniganj ⇄ Kadamtali ⇄ Babubazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Agargaon ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Mirpur 12 ⇄ ECB Square",
  },
  {
    Bus: "Rupa Paribahan \n Dhaka (রুপা পরিবহন বাস)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Sony CInema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 14 ⇄ Vashantek",
  },
  {
    Bus: "Rupkotha \n Dhaka (রুপকথা বাস)",
    Information:
      "Route: Gabtoli ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Safety Druti \n (সেফটি দ্রুতি বাস)",
    Information:
      "Route: Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Khamar Bari ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ City College ⇄ New Market ⇄ Nilkhet ⇄ Azimpur",
  },
  {
    Bus: "Sakalpa Transport \n (স্বকল্প ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Chiriyakhana ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Bangla Motor ⇄ Mogbazar ⇄ Malibagh Moor ⇄ Kamalapur Time: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "Salsabil \n (ছালছাবিল বাস)",
    Information:
      "Route: Postagola ⇄ Dholairpar ⇄ Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Railgate ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Chourasta ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Gazipur Chourasta",
  },
  {
    Bus: "Salsabil \n (ছালছাবিল বাস)",
    Information:
      "Route:  Postagola ⇄ Dholairpar ⇄ Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Railgate ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Chourasta ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Bypass ⇄ Gazipur Chourasta",
  },
  {
    Bus: "Savar Paribahan \n (সাভার পরিবহন বাস)",
    Information:
      "Route: Sadarghat ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Science Lab ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park",
  },
  {
    Bus: "Shadhin \n (স্বাধীন বাস)",
    Information:
      "Route: Bosila ⇄ Mohammadpur ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Mogbazar ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Banasree ⇄ Demra Staff Quarter",
  },
  {
    Bus: "Shadhin Express \n (স্বাধীন এক্সপ্রেস বাস)",
    Information:
      "Route: Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Naya Bazar ⇄ Babubazar ⇄ Keraniganj ⇄ Kadamtali ⇄ Rajendrapur ⇄ Maowa",
  },
  {
    Bus: "Shahria Enterprise \n (শাহরিয়া এন্টারপ্রাইজ বাস)",
    Information:
      "Route:  Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Shukrabad ⇄ Kalabagan ⇄ City College ⇄ Science Lab ⇄ Katabon ⇄ Shahbag ⇄ Matsya Bhaban ⇄ Kakrail ⇄ Fakirapul ⇄ Arambagh ⇄ Motijheel ⇄ Ittefaq Moor ⇄ Tikatuli ⇄ Dayaganj ⇄ Gandaria ⇄ Jurain ⇄ Postagola",
  },
  {
    Bus: "Shatabdi \n (শতাব্দি বাস)",
    Information:
      "Route: Motijheel ⇄ Paltan ⇄ Kakrail ⇄ Malibagh Moor ⇄ Mouchak ⇄ Mogbazar ⇄ Satrasta ⇄ Nabisco ⇄ Mohakhali ⇄ Chairman Bari ⇄ Banani ⇄ Kakali ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Kamarpara",
  },
  {
    Bus: "Shikhor Paribahan \n (শিখর পরিবহন বাস)",
    Information:
      "Route:  Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Janapath Moor ⇄ Jatrabari",
  },
  {
    Bus: "Shikhor Paribahan \n (শিখর পরিবহন )",
    Information:
      "Route: Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Bijoy Sarani ⇄ Agargaon ⇄ IDB ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 12",
  },
  {
    Bus: "Suveccha \n (শুভেচ্ছা )",
    Information:
      "Route: Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Dhakeshwari ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Nobinagar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "Suvojatri \n(শুভযাত্রী )",
    Information:
      "Route:  Fulbaria ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bata Signal ⇄ Science Lab ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Manikganj",
  },
  {
    Bus: "Siam Transport \n (সিয়াম ট্রান্সপোর্ট বাস)",
    Information:
      "Route:  Banasree ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Kamarpara ⇄ Dhour ⇄ Beribadh ⇄ Ashulia ⇄ Zirabo ⇄ Fantasy Kingdom ⇄ Jamgora ⇄ Shimultola ⇄ Baipayl ⇄ Palli Bidyut ⇄ Savar Cantonment ⇄ Nobinagar",
  },
  {
    Bus: "Skyline \n (স্কাই লাইন বাস)",
    Information:
      "Route: Sadarghat ⇄ Ray Saheb Bazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Nabisco ⇄ Mohakhali ⇄ Chairman Bari ⇄ Sainik Club ⇄ Banani ⇄ Kakali ⇄ Staff Road ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Chourasta",
  },
  {
    Bus: "Somota Paribahan \n (সমতা পরিবহন বাস)",
    Information:
      "Route: Chittagong Road ⇄ Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Dhakeshwari ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Rainkhola ⇄ Chiriyakhana",
  },
  {
    Bus: "Somoy \n (সময় বাস)",
    Information:
      "Route:  Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad Janapath Moor ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Press Club ⇄ High Court ⇄ Matsya Bhaban ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Bijoy Sarani ⇄ Agargaon ⇄ IDB ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 12",
  },
  {
    Bus: "Somoy Niyantran \n (সময় নিয়ন্ত্রণ বাস)",
    Information:
      "Route:  Mirpur 12 ⇄ Pallabi ⇄ Purobi ⇄ Mirpur 11 ⇄ Mirpur 10 ⇄ Kazipara ⇄ Shewrapara ⇄ Taltola ⇄ Agargaon ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Naya Bazar ⇄ Babubazar ⇄ Keraniganj",
  },
  {
    Bus: "Super \n (সুপার বাস)",
    Information: "Route:  Gulistan ⇄ Shahbag ⇄ Farmgate ⇄ Shyamoli ⇄ Gabtoli ⇄ Savar ⇄ Nobinagar",
  },
  {
    Bus: "Supravat \n (সুপ্রভাত বাস)",
    Information:
      "Route:  Victoria Park ⇄ Sadarghat ⇄ Ray Saheb Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi",
  },
  {
    Bus: "Swajan Paribahan \n (স্বজন পরিবহন বাস)",
    Information:
      "Route:  Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Naya Bazar ⇄ Ray Saheb Bazar ⇄ Sadarghat",
  },
  {
    Bus: "Talukdar \n (তালুকদার বাস)",
    Information:
      "Route:  Chiriyakhana ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Mogbazar ⇄ Mouchak ⇄ Malibagh Moor ⇄ Rajarbag ⇄ Khilgaon Flyover ⇄ Bashabo ⇄ Mugdapara ⇄ Manik Nagar ⇄ Golapbag Chourasta ⇄ Sayedabad ⇄ Janapath Moor ⇄ Jatrabari ⇄ Kazla ⇄ Shonir Akhra ⇄ Rayerbag ⇄ Matuail ⇄ Sign Board ⇄ Sanarpar ⇄ Chittagong Road",
  },
  {
    Bus: "Tanjil Paribahan \n (তানজিল পরিবহন বাস)",
    Information:
      "Route:  Chiriyakhana ⇄ Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Naya Bazar ⇄ Ray Saheb Bazar ⇄ Sadarghat Time: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "Taranga Plus \n (তরঙ্গ প্লাস বাস)",
    Information:
      "Route: Mohammadpur Bus Stand ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Banasree ⇄ South Banasree",
  },
  {
    Bus: "Tetulia \n (তেতুলিয়া বাস)",
    Information:
      "Route:  Shia Mosque ⇄ Japan Garden City ⇄ Ring road ⇄ Adabor Shyamoli ⇄ Shishu Mela ⇄ Agargaon ⇄ Taltola ⇄ Shewrapara ⇄ Kazipara ⇄ Mirpur 10 ⇄ Mirpur 11 ⇄ Purobi ⇄ Pallabi ⇄ Kalshi ⇄ ECB Square ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ House Building ⇄ Abdullahpur",
  },
  {
    Bus: "Thikana \n (ঠিকানা বাস)",
    Information:
      "Route:  Sign Board ⇄ Matuail ⇄ Rayerbag ⇄ Shonir Akhra ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Dhakeshwari ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "Thikana Express \n (ঠিকানা এক্সপ্রেস বাস)",
    Information:
      "Route:  Shonbari Sreenagar ⇄ Nimtola ⇄ Kuchimura ⇄ Rajendrapur ⇄ Hasnabad ⇄ Postagola ⇄ Jurain ⇄ Dholairpar ⇄ Jatrabari ⇄ Sayedabad ⇄ Gulistan ⇄ Chankhar Pul ⇄ Bakshi Bazar ⇄ Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Dhanmondi 32 ⇄ Dhanmondi 27 ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Gabtoli ⇄ Amin Bazar ⇄ Hemayetpur ⇄ Savar ⇄ Baipayl ⇄ Zirani Bazar ⇄ Nandan Park ⇄ Chandra",
  },
  {
    Bus: "Titas \n (তিতাস বাস)",
    Information: "Route:  Chiriyakhana ⇄ Mirpur 1 ⇄ Gabtoli ⇄ Savar ⇄ Nobinagar Chandra",
  },
  {
    Bus: "Transilva \n (ট্রান্সিল্ভা বাস)",
    Information:
      "Route: Mirpur 1 ⇄ Ansar Camp ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ Science Lab ⇄ Bata Signal ⇄ Shahbag ⇄ Matsya Bhaban ⇄ High Court ⇄ Press Club Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel ⇄ Sayedabad ⇄ Janapath Moor ⇄ Jatrabari",
  },
  {
    Bus: "Trust Transport Services \n (ট্রাষ্ট ট্রান্সপোর্ট বাস)",
    Information: "Route: Mirpur 10 ⇄ Mirpur 13 ⇄ Mirpur 14 ⇄ Kachukhet ⇄ Sainik Club ⇄ Banani",
  },
  {
    Bus: "Trust Transport Services \n (ট্রাষ্ট ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Mirpur 10 ⇄ Mirpur 13 ⇄ Mirpur 14 ⇄ Kachukhet ⇄ Workshop ⇄ Saudi Colony ⇄ Jahangir Gate ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag",
  },
  {
    Bus: "Trust Transport Services \n (ট্রাষ্ট ট্রান্সপোর্ট বাস)",
    Information:
      "Route:  Mirpur DOHS ⇄ Kalshi ⇄ ECB Square ⇄ Garrison (Cantonment) ⇄ Adamjee School ⇄ Workshop ⇄ Saudi Colony ⇄ Jahangir Gate ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ Dainik Bangla Moor ⇄ Motijheel",
  },
  {
    Bus: "Trust Transport Services (AC) \n (ট্রাষ্ট ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Mirpur DOHS ⇄ Kalshi ⇄ ECB Square ⇄ Garrison (Cantonment) ⇄ Adamjee School ⇄ Workshop ⇄ Saudi Colony ⇄ Jahangir Gate ⇄ Farmgate ⇄ Kawran Bazar",
  },
  {
    Bus: "Turag \n (ট্রাষ্ট ট্রান্সপোর্ট বাস)",
    Information:
      "Route: Jatrabari ⇄ Sayedabad ⇄ Mugdapara ⇄ Bashabo ⇄ Khilgaon ⇄ Malibagh Moor ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Uttar Badda ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Chourasta ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi",
  },
  {
    Bus: "Victor Classic \n (ভিক্টর ক্লাসিক বাস)",
    Information:
      "Route: Sadarghat ⇄ Ray Saheb Bazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Diabari Type: Semi-Sitting Service (Check System)",
  },
  {
    Bus: "Victor Paribahan \n (ভিক্টর পরিবহন বাস)",
    Information:
      "Route: Sadarghat ⇄ Ray Saheb Bazar ⇄ Naya Bazar ⇄ Golap Shah Mazar ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Malibagh Railgate ⇄ Hazipara ⇄ Rampura Bazar ⇄ Rampura Bridge ⇄ Merul ⇄ Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road Type: Semi-Sitting Service (Check System) \nTime: 6:30 AM – 10:30 PM",
  },
  {
    Bus: "VIP 27 \n (ভিআইপি ২৭ বাস)",
    Information:
      "Route: Azimpur ⇄ Nilkhet ⇄ New Market ⇄ City College ⇄ Kalabagan ⇄ Banani ⇄ Kakali ⇄ MES ⇄ Shewra ⇄ Kuril Bishwa Road ⇄ Khilkhet ⇄ Airport ⇄ Jashimuddin (Uttara) ⇄ Rajlakshmi ⇄ Azampur ⇄ House Building ⇄ Abdullahpur ⇄ Tongi ⇄ Station Road ⇄ Mill Gate ⇄ Board Bazar ⇄ Gazipur Chourasta",
  },
  {
    Bus: "Welcome \n (ওয়েলকাম বাস)",
    Information:
      "Route: Nandan Park ⇄ Zirani Bazar ⇄ Baipayl ⇄ Nobinagar ⇄ Savar ⇄ Hemayetpur ⇄ Amin Bazar ⇄ Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Khamar Bari ⇄ Farmgate ⇄ Kawran Bazar ⇄ Bangla Motor ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Gulistan ⇄ Motijheel Time: 5:30 AM – 10:30 PM",
  },
  {
    Bus: "Winner \n (উইনার বাস)",
    Information:
      "Route:  Azimpur ⇄ Eden College ⇄ Nilkhet ⇄ New Market ⇄ Science Lab ⇄ City College ⇄ Kalabagan ⇄ Panthapath ⇄ Kawran Bazar ⇄ Bot tola ⇄ Nabisco ⇄ Mohakhali ⇄ Wireless ⇄ Gulshan 1 ⇄ Badda ⇄ Badda Link Road ⇄ Uttar Badda ⇄ Shahjadpur ⇄ Bashtola ⇄ Notun Bazar ⇄ Nadda ⇄ Bashundhara ⇄ Jamuna Future Park ⇄ Kuril Bishwa Road",
  },
  {
    Bus: "13 No. Bus Route Dhaka (১৩নং বাস)",
    Information:
      "Route:  Mohammadpur ⇄ Shankar ⇄ Star Kabab ⇄ Dhanmondi 15 ⇄ Jigatola ⇄ City College ⇄ Science Lab ⇄ New Market ⇄ Nilkhet ⇄ Azimpur",
  },
  {
    Bus: "4 No. Alike Bus Route Dhaka (৪নং বাস)",
    Information:
      "Route: Balughat ⇄ Signal ⇄ CMH ⇄ Garrison (Cantonment) ⇄ Adamjee College ⇄ Workshop ⇄ Jahangir Gate ⇄ Bijoy Sarani ⇄ Farmgate ⇄ Bangla Motor ⇄ Shahbag ⇄ Paltan ⇄ Gulistan ⇄ Motijheel",
  },
  {
    Bus: "6 No. Bus Route Dhaka (৬নং বাস)",
    Information:
      "Route:  Kamalapur ⇄ Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Mogbazar ⇄ Kawran Bazar ⇄ Farmgate ⇄ Jahangir Gate ⇄ Bijoy Sarani ⇄ Mohakhali ⇄ Gulshan 1 ⇄ Gulshan 2 ⇄ Notun Bazar",
  },
  {
    Bus: "6 No. Motijheel Banani Transport Bus Route Dhaka (৬নং মতিঝিল বনানী ট্রান্সপোর্ট বাস)",
    Information:
      "Route:  Kamalapur ⇄ Motijheel ⇄ Gulistan ⇄ GPO ⇄ Paltan ⇄ Kakrail ⇄ Shantinagar ⇄ Malibagh Moor ⇄ Mouchak ⇄ Mogbazar ⇄ Kawran Bazar ⇄ Farmgate ⇄ Jahangir Gate ⇄ Bijoy Sarani ⇄ Mohakhali ⇄ Gulshan 1 ⇄ Gulshan 2 ⇄ Notun Bazar",
  },
  {
    Bus: "7 No. Bus Route Dhaka (৭নং বাস)",
    Information:
      "Route: Gabtoli ⇄ Technical ⇄ Kallyanpur ⇄ Shyamoli ⇄ Shishu Mela ⇄ College Gate ⇄ Asad Gate ⇄ Dhanmondi 27 ⇄ Dhanmondi 32 ⇄ Kalabagan ⇄ Science Lab ⇄ Katabon ⇄ Shahbag ⇄ High Court ⇄ Press Club ⇄ Paltan ⇄ GPO ⇄ Golap Shah Mazar ⇄ Gulistan ⇄ Naya Bazar ⇄ Ray Saheb Bazar ⇄ Sadarghat",
  },
  {
    Bus: "8 No. Bus Route Dhaka (৮নং বাস)",
    Information:
      "Route:  Jatrabari ⇄ Janapath Moor ⇄ Sayedabad ⇄ Motijheel ⇄ Dainik Bangla Moor ⇄ Paltan ⇄ Press Club ⇄ Matsya Bhaban ⇄ High Court ⇄ Shahbag ⇄ Bangla Motor ⇄ Kawran Bazar ⇄ Farmgate ⇄ Khamar Bari ⇄ Asad Gate ⇄ College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Technical ⇄ Gabtoli",
  },
  {
    Bus: "9 No. Bus Route Dhaka (৯নং বাস)",
    Information:
      "Route: College Gate ⇄ Shishu Mela ⇄ Shyamoli ⇄ Kallyanpur ⇄ Darussalam ⇄ Technical ⇄ Bangla College ⇄ Tolarbag ⇄ Ansar Camp ⇄ Mirpur 1 ⇄ Sony Cinema Hall ⇄ Mirpur 2 ⇄ Proshika Moor ⇄ Pallabi ⇄ Mirpur 12",
  },
]

function BusSearch({ busData }) {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [results, setResults] = useState([])
  const [expandedId, setExpandedId] = useState(null)
  const [fromSuggestions, setFromSuggestions] = useState([])
  const [toSuggestions, setToSuggestions] = useState([])
  const [showFromSuggestions, setShowFromSuggestions] = useState(false)
  const [showToSuggestions, setShowToSuggestions] = useState(false)

  const extractStops = (info) => {
    const routeMatch = info.match(/Route:(.*?)(?:Type:|Time:|$)/s)
    if (routeMatch) {
      return routeMatch[1]
        .split("⇄")
        .map(stop => stop.trim())
        .filter(stop => stop.length > 0)
    }
    return []
  }

  const getAllLocations = () => {
    const locations = new Set()
    busData.forEach(route => {
      const stops = extractStops(route.Information)
      stops.forEach(stop => locations.add(stop))
    })
    return Array.from(locations).sort()
  }

  const getSuggestions = (input) => {
    if (!input || input.length < 2) return []
    const allLocations = getAllLocations()
    return allLocations
      .filter(loc => loc.toLowerCase().includes(input.toLowerCase()))
      .slice(0, 8)
  }

  const handleFromChange = (value) => {
    setFrom(value)
    if (value.length >= 2) {
      setFromSuggestions(getSuggestions(value))
      setShowFromSuggestions(true)
    } else {
      setShowFromSuggestions(false)
    }
  }

  const handleToChange = (value) => {
    setTo(value)
    if (value.length >= 2) {
      setToSuggestions(getSuggestions(value))
      setShowToSuggestions(true)
    } else {
      setShowToSuggestions(false)
    }
  }

  const selectFromSuggestion = (suggestion) => {
    setFrom(suggestion)
    setShowFromSuggestions(false)
  }

  const selectToSuggestion = (suggestion) => {
    setTo(suggestion)
    setShowToSuggestions(false)
  }

  const extractTypeAndTime = (info) => {
    const typeMatch = info.match(/Type:\s*([^\n]+)/)
    const timeMatch = info.match(/Time:\s*([^\n]+)/)
    return {
      type: typeMatch ? typeMatch[1].trim() : null,
      time: timeMatch ? timeMatch[1].trim() : null
    }
  }

  const handleSearch = () => {
    if (!from && !to) {
      setResults([])
      return
    }

    const filtered = busData.filter(route => {
      const stops = extractStops(route.Information)
      const routeText = route.Information.toLowerCase()
      
      const fromMatch = !from || stops.some(stop => 
        stop.toLowerCase().includes(from.toLowerCase())
      ) || routeText.includes(from.toLowerCase())
      
      const toMatch = !to || stops.some(stop => 
        stop.toLowerCase().includes(to.toLowerCase())
      ) || routeText.includes(to.toLowerCase())

      return fromMatch && toMatch
    })
    
    setResults(filtered)
  }

  const getBusName = (busStr) => {
    return busStr.split('\n')[0].trim()
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <label className="block text-sm font-medium mb-2">From</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={from}
              onChange={(e) => handleFromChange(e.target.value)}
              onFocus={() => from.length >= 2 && setShowFromSuggestions(true)}
              placeholder="e.g. Mirpur, Gulshan, Uttara..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {showFromSuggestions && fromSuggestions.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {fromSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => selectFromSuggestion(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 transition flex items-center gap-2 border-b border-gray-100 last:border-b-0"
                >
                  <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="relative">
          <label className="block text-sm font-medium mb-2">To</label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={to}
              onChange={(e) => handleToChange(e.target.value)}
              onFocus={() => to.length >= 2 && setShowToSuggestions(true)}
              placeholder="e.g. Motijheel, Airport, Gabtoli..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {showToSuggestions && toSuggestions.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
              {toSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => selectToSuggestion(suggestion)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 transition flex items-center gap-2 border-b border-gray-100 last:border-b-0"
                >
                  <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                  <span className="text-sm">{suggestion}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleSearch}
          className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold flex items-center gap-2 hover:shadow-lg transition"
        >
          <Search className="h-5 w-5" />
          Search Routes
        </button>
        {(from || to) && (
          <button
            onClick={() => {
              setFrom("")
              setTo("")
              setResults([])
            }}
            className="px-6 py-3 rounded-full border-2 border-gray-300 hover:border-red-400 hover:text-red-600 font-medium transition"
          >
            Clear
          </button>
        )}
      </div>

      {results.length > 0 && (
        <div className="space-y-4 mt-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Found {results.length} route{results.length !== 1 ? "s" : ""}</h3>
          </div>
          
          {results.map((route, idx) => {
            const stops = extractStops(route.Information)
            const { type, time } = extractTypeAndTime(route.Information)
            const isExpanded = expandedId === idx
            const displayStops = isExpanded ? stops : stops.slice(0, 5)

            return (
              <div key={idx} className="p-5 rounded-2xl border-2 border-gray-200 hover:border-blue-400 bg-white transition-all">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex-shrink-0">
                    <Bus className="h-6 w-6 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-lg font-bold text-gray-900 mb-1">
                      {getBusName(route.Bus)}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {type && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                          <Info className="h-3 w-3" />
                          {type}
                        </span>
                      )}
                      {time && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <Clock className="h-3 w-3" />
                          {time}
                        </span>
                      )}
                    </div>

                    <div className="mb-3">
                      <div className="text-sm font-semibold text-gray-700 mb-2">Route Stops:</div>
                      <div className="flex flex-wrap gap-2">
                        {displayStops.map((stop, i) => (
                          <span key={i} className="inline-flex items-center">
                            <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                              {stop}
                            </span>
                            {i < displayStops.length - 1 && (
                              <ArrowRight className="h-4 w-4 mx-1 text-gray-400" />
                            )}
                          </span>
                        ))}
                        {!isExpanded && stops.length > 5 && (
                          <span className="px-3 py-1.5 text-gray-500 text-sm">
                            +{stops.length - 5} more stops
                          </span>
                        )}
                      </div>
                    </div>

                    {stops.length > 5 && (
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : idx)}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
                      >
                        {isExpanded ? "Show less" : "Show all stops"}
                        <ArrowRight className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {results.length === 0 && (from || to) && (
        <div className="text-center py-12">
          <div className="inline-flex p-4 rounded-full bg-gray-100 mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <p className="text-gray-600 font-medium">No routes found matching your search</p>
          <p className="text-sm text-gray-500 mt-1">Try different location names or check spelling</p>
        </div>
      )}
    </div>
  )
}

export default function Home() {
  const [started, setStarted] = useState(false)
  const [showQuickSearch, setShowQuickSearch] = useState(false)

  const scrollToSearch = () => {
    if (!started) {
      setStarted(true)
      setTimeout(() => {
        document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-slate-200">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg">
                <Bus className="h-5 w-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Dhaka Bus Routes
                </span>
                <p className="text-xs text-gray-500 hidden sm:block">Smart commute planning</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={scrollToSearch}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white hover:shadow-lg transition-all"
              >
                <Search className="h-4 w-4" />
                <span className="hidden sm:inline text-sm font-medium">Search Routes</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        
        <div className="relative container mx-auto max-w-7xl px-4     xl:pt-25">
          <div className="grid md:grid-cols-2 gap-12 items-center pt-10 ">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Live Route Information
              </div>
              
              <h1 className="text-4xl text-black md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Navigate{" "}
                <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Dhaka
                </span>
                {" "}with Confidence
              </h1>
              
              <p className="text-lg md:text-xl text-slate-600 mb-10">
                Find the fastest bus routes between any two locations in Dhaka. 
                Save time, avoid hassle, and commute smarter.
              </p>

              <div className="grid grid-cols-3 text-black gap-6 mb-20 mt-16 p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/80 shadow-lg">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="From "
                    onClick={scrollToSearch}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-blue-500 focus:outline-none cursor-pointer hover:border-blue-300 transition"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="To "
                    onClick={scrollToSearch}
                    readOnly
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-blue-500 focus:outline-none cursor-pointer hover:border-blue-300 transition"
                  />
                </div>
                <button
                  onClick={scrollToSearch}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Search className="h-5 w-5" />
                  Search
                </button>
              </div>

              <div className="grid grid-cols-3 xl:pb-24 gap-6 mt-6">
                {[
                  { label: "Active Routes", value: busRoutes.length + "+" },
                  { label: "Areas Covered", value: "80+" },
                  { label: "Daily Users", value: "15K+" },
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-2xl md:text-3xl font-bold text-slate-800">{stat.value}</div>
                    <div className="text-sm text-slate-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="hidden md:block relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-3xl blur-3xl" />
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                <img 
                  src="/bus.png" 
                  alt="BRTC Bus"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
                <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-2xl shadow-xl">
                  <div className="text-sm font-semibold">Dhaka Bus Service</div>
                  <div className="text-xs opacity-90">Reliable & Affordable</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {started && (
        <>
          <main className="container text-black mx-auto max-w-7xl px-4 py-16">
            <div id="search-section" className="rounded-3xl bg-white p-6 md:p-8 shadow-2xl border border-slate-200">
              <div className="mb-6">
                <h2 className="text-2xl font-bold">Find Your Route</h2>
                <p className="text-gray-600 mt-1">Search by area names or landmarks</p>
              </div>
              <BusSearch busData={busRoutes} />
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm">
                <span className="text-slate-600">💡 Try:</span>
                <span className="font-medium">Mirpur to Gulshan</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-sm">
                <span className="text-slate-600">🎯 Tip:</span>
                <span className="font-medium">Search single location to see all routes</span>
              </div>
            </div>
          </main>

          <section className="py-16">
            <div className="container mx-auto max-w-7xl px-4">
              <div className="grid text-black md:grid-cols-3 gap-8 pb-10">
                {[
                  {
                    icon: <Search className="h-6 w-6" />,
                    title: "Smart Search",
                    desc: "Find routes using area names, landmarks, or specific locations"
                  },
                  {
                    icon: <Bus className="h-6 w-6" />,
                    title: "Detailed Info",
                    desc: "View complete route stops, timings, and service types"
                  },
                  {
                    icon: <MapPin className="h-6 w-6" />,
                    title: "Wide Coverage",
                    desc: "Comprehensive coverage of all major Dhaka areas"
                  }
                ].map((feature, i) => (
                  <div key={i} className="text-center">
                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white mb-4">
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-slate-600 text-sm">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <footer className="bg-slate-100 border-t pt-10 border-slate-200"> 
        <div className="container mx-auto max-w-7xl px-4 py-6 text-center text-sm text-slate-500">
          &copy; {new Date().getFullYear()} Wasee || Arafat. All rights reserved.
        </div>
      </footer>
          </section>
        </>
      )}
    
    </div>
  )
}