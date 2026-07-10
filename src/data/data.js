import atulImg from '../assets/team/Atul Kumar Cinematographer.jpeg';
import dipanshuImg from '../assets/team/Dipanshu Videographer.jpeg';
import rahulImg from '../assets/team/Rahul Videographer.jpeg';
import sachinImg from '../assets/team/Sachin candidate photographer.jpeg';
import sujeetImg from '../assets/team/Sujeet Photographer.jpeg';
import manishImg from '../assets/team/Manish Video Editor .jpeg';
import sushilImg from '../assets/team/Sushil Videographer.jpeg';

import weddingVideo1 from '../assets/portfolio/Wedding 1.MP4';
import weddingVideo2 from '../assets/portfolio/Weeding 2.MP4';
import weddingVideo3 from '../assets/portfolio/Weeding 3.MP4';
import weddingVideo4 from '../assets/portfolio/Weeding 4.MP4';
import weddingVideo5 from '../assets/portfolio/Weeding 5.MP4';
import weddingVideo6 from '../assets/portfolio/Weeding 6.MP4';

import photo1 from '../assets/portfolio/images/1.jpeg';
import photo2 from '../assets/portfolio/images/2.jpeg';
import photo3 from '../assets/portfolio/images/3.jpeg';
import photo4 from '../assets/portfolio/images/4.jpeg';
import photo5 from '../assets/portfolio/images/5.jpeg';
import photo6 from '../assets/portfolio/images/6.jpeg';

export const services = [
  {
    id: 1,
    icon: "📸",
    title: "Wedding Photography",
    description: "Capturing your most precious moments with cinematic elegance. Every frame tells your love story.",
    price: "Starting ₹25,000"
  },
  {
    id: 2,
    icon: "🎬",
    title: "Videography & Films",
    description: "Cinematic wedding films, reels, and brand videos that leave you speechless.",
    price: "Starting ₹35,000"
  },
  {
    id: 3,
    icon: "👗",
    title: "Fashion & Portfolio",
    description: "High-fashion shoots, model portfolios, and brand campaigns across India.",
    price: "Starting ₹15,000"
  },
  {
    id: 4,
    icon: "🏢",
    title: "Corporate Photography",
    description: "Professional corporate events, headshots, and brand identity shoots.",
    price: "Starting ₹20,000"
  },
  {
    id: 5,
    icon: "🎉",
    title: "Events & Parties",
    description: "Birthdays, concerts, product launches — we cover it all with flair.",
    price: "Starting ₹12,000"
  },
  {
    id: 6,
    icon: "🌄",
    title: "Travel & Destination",
    description: "All-India destination shoots. From Rajasthan to Kerala, we travel with you.",
    price: "Starting ₹40,000"
  }
];

// Real team — update roles/experience below anytime, they're just plain text
export const team = [
  {
    id: 1,
    name: "Atul Kumar",
    role: "Founder & Lead Cinematographer",
    location: "Pan India",
    image: atulImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "10+ Years"
  },
  {
    id: 2,
    name: "Dipanshu",
    role: "Videographer",
    location: "Pan India",
    image: dipanshuImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "5+ Years"
  },
  {
    id: 3,
    name: "Rahul",
    role: "Videographer",
    location: "Pan India",
    image: rahulImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "4+ Years"
  },
  {
    id: 4,
    name: "Sachin",
    role: "Photographer",
    location: "Pan India",
    image: sachinImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "3+ Years"
  },
  {
    id: 5,
    name: "Sujeet",
    role: "Photographer",
    location: "Pan India",
    image: sujeetImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "6+ Years"
  },
  {
    id: 6,
    name: "Manish",
    role: "Video Editor",
    location: "Pan India",
    image: manishImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "4+ Years"
  },
  {
    id: 7,
    name: "Sushil",
    role: "Videographer",
    location: "Pan India",
    image: sushilImg,
    instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
    experience: "4+ Years"
  }
];

export const equipment = [
  { icon: "📷", name: "Sony A7R V", category: "Camera" },
  { icon: "📷", name: "Canon EOS R5", category: "Camera" },
  { icon: "🔭", name: "85mm f/1.4 Prime", category: "Lens" },
  { icon: "🔭", name: "24-70mm f/2.8", category: "Lens" },
  { icon: "💡", name: "Profoto B10", category: "Lighting" },
  { icon: "💡", name: "Aputure 300D", category: "Lighting" },
  { icon: "🚁", name: "DJI Mavic 3 Pro", category: "Drone" },
  { icon: "🎥", name: "DJI Ronin RS3", category: "Gimbal" },
  { icon: "🎞️", name: "4K Cinema Lenses", category: "Video" },
  { icon: "🖥️", name: "Adobe Suite", category: "Editing" },
  { icon: "📡", name: "Wireless Flash System", category: "Lighting" },
  { icon: "🎒", name: "Full Backup Kit", category: "Backup" }
];

// Real portfolio — actual photos + wedding video projects (rename titles below anytime)
export const portfolioImages = [
  { id: 1, url: photo1, type: "image", category: "Wedding", title: "Real Frame 01" },
  { id: 2, url: photo2, type: "image", category: "Wedding", title: "Real Frame 02" },
  { id: 3, url: photo3, type: "image", category: "Wedding", title: "Real Frame 03" },
  { id: 4, url: photo4, type: "image", category: "Wedding", title: "Real Frame 04" },
  { id: 5, url: photo5, type: "image", category: "Wedding", title: "Real Frame 05" },
  { id: 6, url: photo6, type: "image", category: "Wedding", title: "Real Frame 06" },
  { id: 7, url: weddingVideo1, type: "video", category: "Wedding", title: "Wedding Film 01" },
  { id: 8, url: weddingVideo2, type: "video", category: "Wedding", title: "Wedding Film 02" },
  { id: 9, url: weddingVideo3, type: "video", category: "Wedding", title: "Wedding Film 03" },
  { id: 10, url: weddingVideo4, type: "video", category: "Wedding", title: "Wedding Film 04" },
  { id: 11, url: weddingVideo5, type: "video", category: "Wedding", title: "Wedding Film 05" },
  { id: 12, url: weddingVideo6, type: "video", category: "Wedding", title: "Wedding Film 06" }
];

export const testimonials = [
  {
    id: 1,
    name: "Priyanka & Rahul",
    event: "Wedding - Delhi",
    text: "Absolutely mind-blowing! Our wedding photos look like a Bollywood movie. Every single guest asked who the photographer was. 10/10 would recommend!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop"
  },
  {
    id: 2,
    name: "Zara Fashion House",
    event: "Fashion Campaign - Mumbai",
    text: "We've worked with photographers across Europe and India. These guys are world-class. The creativity they bring is unmatched.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop"
  },
  {
    id: 3,
    name: "Vikram Malhotra",
    event: "Corporate Event - Bangalore",
    text: "Professional, punctual, and incredibly talented. Our annual conference coverage was phenomenal. Hiring them again for sure!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
  }
];

export const socialLinks = {
  instagram: "https://www.instagram.com/g.a.n.e.s.h_05?utm_source=qr",
  youtube: "https://youtube.com",
  facebook: "https://facebook.com",
  pinterest: "https://pinterest.com",
  whatsapp: "https://wa.me/918287290014"
};