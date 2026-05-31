CREATE TABLE IF NOT EXISTS public.site_settings (
  id int PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  settings jsonb NOT NULL DEFAULT '{}',
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read site_settings"
  ON public.site_settings FOR SELECT USING (true);

CREATE POLICY "admin write site_settings"
  ON public.site_settings FOR ALL
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

INSERT INTO public.site_settings (id, settings) VALUES (1, '{
  "site_name": "Trichy Insight",
  "tagline": "தமிழ்நாட்டின் குரல்",
  "domain": "trichyinsight.online",
  "logo_url": "",
  "primary_color": "#DC2626",
  "twitter_handle": "@trichyinsight",
  "publication_id": "CAowx7nGDA",
  "contact_email": "contact@trichyinsight.com",
  "contact_phone": "+919600210429",
  "whatsapp_number": "919600210429",
  "youtube_url": "https://www.youtube.com/@trichyinsight",
  "instagram_url": "https://www.instagram.com/trichyinsight/",
  "facebook_url": "https://www.facebook.com/trichyinsight",
  "about_text": "திருச்சிராப்பள்ளி மாவட்டத்தின் நம்பகமான உள்ளூர் செய்திகள், நிகழ்வுகள் மற்றும் தகவல்களுக்கான முன்னணி டிஜிட்டல் தளம்.",
  "location": "திருச்சிராப்பள்ளி, தமிழ்நாடு",
  "maps_url": "https://maps.google.com/?q=Tiruchirappalli,Tamil+Nadu",
  "vapid_email": "admin@trichyinsight.online",
  "rss_description": "திருச்சிராப்பள்ளி மாவட்டத்தின் முக்கிய செய்திகள் | Trichy latest news in Tamil",
  "categories": [
    {"id": "civic", "label": "குடிமை பிரச்சனைகள்", "color": "#3B82F6"},
    {"id": "political", "label": "அரசியல் பகுப்பாய்வு", "color": "#8B5CF6"},
    {"id": "viral", "label": "வைரல்", "color": "#DC2626"},
    {"id": "business", "label": "வணிக சிறப்புப் பதிவு", "color": "#10B981"}
  ]
}'::jsonb)
ON CONFLICT (id) DO NOTHING;

CREATE TRIGGER update_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
