import { FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="footer">
      <a href="https://www.instagram.com/aiz_waryeahhh/" target="_blank" rel="noreferrer">
        <FaInstagram size={28} />
      </a>
      <a href="https://www.linkedin.com/feed/?trk=404_page" target="_blank" rel="noreferrer">
        <FaLinkedin size={28} />
      </a>
      
    </footer>
  );
}
