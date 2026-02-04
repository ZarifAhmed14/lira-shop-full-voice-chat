-- Create products table with 50 beauty products
CREATE TABLE public.products (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  name_en TEXT NOT NULL,
  brand TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  image_url TEXT,
  stock INTEGER NOT NULL DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on products (public read access)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Anyone can view products
CREATE POLICY "Products are publicly viewable" 
ON public.products 
FOR SELECT 
USING (true);

-- Create cart items table
CREATE TABLE public.cart_items (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, product_id)
);

-- Enable RLS on cart_items
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

-- Users can view their own cart items
CREATE POLICY "Users can view their own cart items" 
ON public.cart_items 
FOR SELECT 
USING (auth.uid() = user_id);

-- Users can insert their own cart items
CREATE POLICY "Users can insert their own cart items" 
ON public.cart_items 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own cart items
CREATE POLICY "Users can update their own cart items" 
ON public.cart_items 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Users can delete their own cart items
CREATE POLICY "Users can delete their own cart items" 
ON public.cart_items 
FOR DELETE 
USING (auth.uid() = user_id);

-- Insert 50 beauty products
INSERT INTO public.products (name, name_en, brand, price, description, category, image_url) VALUES
-- Serums (10)
('রেডিয়েন্ট গ্লো সিরাম', 'Radiant Glow Serum', 'লিরা এসেনশিয়ালস', 4800, 'ভিটামিন সি এবং হায়ালুরোনিক অ্যাসিড সমৃদ্ধ এই সিরাম আপনার ত্বককে উজ্জ্বল ও প্রাণবন্ত করে তোলে।', 'সিরাম', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'),
('নায়াসিনামাইড সিরাম', 'Niacinamide Serum', 'লিরা প্রো', 3900, 'পোরস ছোট করে এবং ত্বকের টেক্সচার উন্নত করে।', 'সিরাম', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'),
('রেটিনল নাইট সিরাম', 'Retinol Night Serum', 'লিরা প্রো', 5500, 'রাতের বেলায় ত্বক পুনর্গঠন করে এবং বলিরেখা কমায়।', 'সিরাম', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400'),
('হায়ালুরোনিক অ্যাসিড সিরাম', 'Hyaluronic Acid Serum', 'লিরা এসেনশিয়ালস', 4200, 'গভীর আর্দ্রতা প্রদান করে এবং ত্বক প্লাম্প করে।', 'সিরাম', 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400'),
('অ্যান্টি-এজিং সিরাম', 'Anti-Aging Serum', 'লিরা লাক্স', 6800, 'পেপটাইড সমৃদ্ধ ফর্মুলা যা বয়সের ছাপ কমায়।', 'সিরাম', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400'),
('ব্রাইটেনিং সিরাম', 'Brightening Serum', 'লিরা ন্যাচারালস', 3600, 'কালো দাগ ও অসমান ত্বকের রং দূর করে।', 'সিরাম', 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400'),
('স্যালিসাইলিক অ্যাসিড সিরাম', 'Salicylic Acid Serum', 'লিরা ক্লিয়ার', 2900, 'ব্রণ নিয়ন্ত্রণ করে এবং পোরস পরিষ্কার রাখে।', 'সিরাম', 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400'),
('গ্লাইকোলিক অ্যাসিড সিরাম', 'Glycolic Acid Serum', 'লিরা প্রো', 3400, 'মৃত কোষ দূর করে এবং ত্বক মসৃণ করে।', 'সিরাম', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400'),
('ভিটামিন ই সিরাম', 'Vitamin E Serum', 'লিরা ন্যাচারালস', 2800, 'ত্বককে সুরক্ষিত রাখে এবং পুষ্টি প্রদান করে।', 'সিরাম', 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400'),
('কোলাজেন বুস্টার সিরাম', 'Collagen Booster Serum', 'লিরা লাক্স', 7200, 'কোলাজেন উৎপাদন বাড়ায় এবং ত্বক টাইট করে।', 'সিরাম', 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400'),

-- Moisturizers (10)
('হাইড্রা বুস্ট ময়েশ্চারাইজার', 'Hydra Boost Moisturizer', 'লিরা এসেনশিয়ালস', 3500, '৭২ ঘণ্টা পর্যন্ত ত্বক হাইড্রেটেড রাখে।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400'),
('ডেইলি ময়েশ্চারাইজার SPF30', 'Daily Moisturizer SPF30', 'লিরা এসেনশিয়ালস', 4100, 'সান প্রোটেকশন সহ দৈনিক ময়েশ্চারাইজার।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400'),
('নাইট রিপেয়ার ক্রিম', 'Night Repair Cream', 'লিরা প্রো', 4800, 'রাতে ত্বক মেরামত করে এবং পুনর্জীবিত করে।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400'),
('অয়েল-ফ্রি ময়েশ্চারাইজার', 'Oil-Free Moisturizer', 'লিরা ক্লিয়ার', 2900, 'তৈলাক্ত ত্বকের জন্য হালকা ময়েশ্চারাইজার।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400'),
('অ্যালো ভেরা জেল ময়েশ্চারাইজার', 'Aloe Vera Gel Moisturizer', 'লিরা ন্যাচারালস', 2200, 'শীতল এবং সতেজ অনুভূতি দেয়।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'),
('রিচ ময়েশ্চারাইজিং ক্রিম', 'Rich Moisturizing Cream', 'লিরা লাক্স', 5200, 'শুষ্ক ত্বকের জন্য গভীর পুষ্টি।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400'),
('সেনসিটিভ স্কিন ময়েশ্চারাইজার', 'Sensitive Skin Moisturizer', 'লিরা কেয়ার', 3300, 'সংবেদনশীল ত্বকের জন্য মৃদু ফর্মুলা।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400'),
('ম্যাট ফিনিশ ময়েশ্চারাইজার', 'Matte Finish Moisturizer', 'লিরা ক্লিয়ার', 3100, 'তেল নিয়ন্ত্রণ করে ম্যাট ফিনিশ দেয়।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400'),
('বেরি ব্লাস্ট ময়েশ্চারাইজার', 'Berry Blast Moisturizer', 'লিরা ন্যাচারালস', 2700, 'অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ বেরি এক্সট্র্যাক্ট।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400'),
('হানি গ্লো ময়েশ্চারাইজার', 'Honey Glow Moisturizer', 'লিরা ন্যাচারালস', 2500, 'মধুর প্রাকৃতিক পুষ্টি এবং গ্লো।', 'ময়েশ্চারাইজার', 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400'),

-- Face Mists & Toners (8)
('রোজ পেটাল ফেস মিস্ট', 'Rose Petal Face Mist', 'লিরা ন্যাচারালস', 2800, 'গোলাপ পাপড়ির নির্যাস দিয়ে তাৎক্ষণিক সতেজতা।', 'মিস্ট', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'),
('গ্রিন টি ফেস মিস্ট', 'Green Tea Face Mist', 'লিরা ন্যাচারালস', 2400, 'অ্যান্টিঅক্সিডেন্ট সমৃদ্ধ সতেজতা।', 'মিস্ট', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400'),
('হাইড্রেটিং টোনার', 'Hydrating Toner', 'লিরা এসেনশিয়ালস', 2100, 'ত্বক প্রস্তুত করে এবং আর্দ্র রাখে।', 'টোনার', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'),
('পোর মিনিমাইজিং টোনার', 'Pore Minimizing Toner', 'লিরা ক্লিয়ার', 2600, 'পোরস ছোট করে এবং ত্বক মসৃণ করে।', 'টোনার', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400'),
('এক্সফোলিয়েটিং টোনার', 'Exfoliating Toner', 'লিরা প্রো', 3200, 'মৃদু এক্সফোলিয়েশন এবং রিফ্রেশমেন্ট।', 'টোনার', 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400'),
('ক্যামোমাইল মিস্ট', 'Chamomile Mist', 'লিরা কেয়ার', 2300, 'শান্ত এবং সুদিং প্রভাব।', 'মিস্ট', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400'),
('উইচ হ্যাজেল টোনার', 'Witch Hazel Toner', 'লিরা ক্লিয়ার', 1900, 'তেল নিয়ন্ত্রণ এবং পোর ক্লিনজিং।', 'টোনার', 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400'),
('ল্যাভেন্ডার ফেস মিস্ট', 'Lavender Face Mist', 'লিরা ন্যাচারালস', 2500, 'রিলাক্সিং ল্যাভেন্ডার সুগন্ধ।', 'মিস্ট', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400'),

-- Cleansers (8)
('জেন্টল ফোম ক্লিনজার', 'Gentle Foam Cleanser', 'লিরা এসেনশিয়ালস', 1800, 'মৃদু ফেনা যা ত্বক পরিষ্কার করে।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400'),
('সালফেট-ফ্রি ক্লিনজার', 'Sulfate-Free Cleanser', 'লিরা কেয়ার', 2200, 'মৃদু ক্লিনজিং সালফেট ছাড়া।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400'),
('মাইসেলার ক্লিনজিং ওয়াটার', 'Micellar Cleansing Water', 'লিরা এসেনশিয়ালস', 1600, 'জল ভিত্তিক মেকআপ রিমুভার।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400'),
('ডিপ ক্লিনজিং জেল', 'Deep Cleansing Gel', 'লিরা ক্লিয়ার', 2400, 'গভীর পরিষ্কার এবং তেল নিয়ন্ত্রণ।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'),
('অয়েল ক্লিনজার', 'Oil Cleanser', 'লিরা প্রো', 2800, 'মেকআপ এবং সানস্ক্রিন রিমুভ করে।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'),
('ক্লে ক্লিনজার', 'Clay Cleanser', 'লিরা ন্যাচারালস', 2100, 'মাটির পুষ্টি সহ গভীর পরিষ্কার।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400'),
('মিল্ক ক্লিনজার', 'Milk Cleanser', 'লিরা কেয়ার', 1900, 'শুষ্ক ত্বকের জন্য ক্রিমি ক্লিনজার।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400'),
('চারকোল ক্লিনজার', 'Charcoal Cleanser', 'লিরা ক্লিয়ার', 2300, 'ডিটক্স এবং পোর ক্লিনজিং।', 'ক্লিনজার', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400'),

-- Sunscreens (6)
('ডেইলি সানস্ক্রিন SPF50', 'Daily Sunscreen SPF50', 'লিরা এসেনশিয়ালস', 2900, 'হালকা টেক্সচার সহ উচ্চ সুরক্ষা।', 'সানস্ক্রিন', 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400'),
('ম্যাট সানস্ক্রিন SPF40', 'Matte Sunscreen SPF40', 'লিরা ক্লিয়ার', 2700, 'তৈলাক্ত ত্বকের জন্য ম্যাট ফিনিশ।', 'সানস্ক্রিন', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400'),
('টিন্টেড সানস্ক্রিন', 'Tinted Sunscreen', 'লিরা প্রো', 3400, 'হালকা কভারেজ সহ সান প্রোটেকশন।', 'সানস্ক্রিন', 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400'),
('হাইড্রেটিং সানস্ক্রিন', 'Hydrating Sunscreen', 'লিরা এসেনশিয়ালস', 3100, 'শুষ্ক ত্বকের জন্য ময়েশ্চারাইজিং সানস্ক্রিন।', 'সানস্ক্রিন', 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400'),
('স্পোর্টস সানস্ক্রিন SPF50+', 'Sports Sunscreen SPF50+', 'লিরা অ্যাক্টিভ', 3600, 'ওয়াটারপ্রুফ এবং সোয়েটপ্রুফ।', 'সানস্ক্রিন', 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400'),
('সেনসিটিভ সানস্ক্রিন', 'Sensitive Sunscreen', 'লিরা কেয়ার', 3200, 'সংবেদনশীল ত্বকের জন্য মৃদু ফর্মুলা।', 'সানস্ক্রিন', 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400'),

-- Creams (8)
('ভিটামিন সি ব্রাইটেনিং ক্রিম', 'Vitamin C Brightening Cream', 'লিরা প্রো', 5500, 'কালো দাগ দূর করে ত্বক ফর্সা করে।', 'ক্রিম', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400'),
('অ্যান্টি-রিংকেল ক্রিম', 'Anti-Wrinkle Cream', 'লিরা লাক্স', 6200, 'বলিরেখা এবং সূক্ষ্ম রেখা কমায়।', 'ক্রিম', 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400'),
('আই ক্রিম', 'Eye Cream', 'লিরা প্রো', 4200, 'চোখের নিচের কালো দাগ ও ফোলা কমায়।', 'ক্রিম', 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400'),
('নেক ক্রিম', 'Neck Cream', 'লিরা লাক্স', 4800, 'গলার ত্বক টাইট এবং মসৃণ করে।', 'ক্রিম', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=400'),
('হ্যান্ড ক্রিম', 'Hand Cream', 'লিরা এসেনশিয়ালস', 1400, 'হাত নরম এবং আর্দ্র রাখে।', 'ক্রিম', 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400'),
('ফুট ক্রিম', 'Foot Cream', 'লিরা এসেনশিয়ালস', 1600, 'পায়ের ফাটা ও শুষ্কতা দূর করে।', 'ক্রিম', 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400'),
('অ্যাকনে স্পট ক্রিম', 'Acne Spot Cream', 'লিরা ক্লিয়ার', 1800, 'ব্রণের দাগ দ্রুত কমায়।', 'ক্রিম', 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=400'),
('ডার্ক স্পট কারেক্টর', 'Dark Spot Corrector', 'লিরা প্রো', 3900, 'কালো দাগ এবং পিগমেন্টেশন কমায়।', 'ক্রিম', 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=400');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for cart_items timestamp updates
CREATE TRIGGER update_cart_items_updated_at
BEFORE UPDATE ON public.cart_items
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();