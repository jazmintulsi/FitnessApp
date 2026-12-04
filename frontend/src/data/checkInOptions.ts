import {
    Battery,
    BatteryLow,
    BatteryMedium,
    BatteryFull,
    BatteryCharging,
    Smile,
    SmilePlus,
    Meh,
    Frown,
    Annoyed,
} from 'lucide-react'

export const energyOptions = [
    { label: 'Very low', value: 'VERY_LOW', icon: Battery, subtitle: 'Feeling drained' },
    { label: 'Low', value: 'LOW', icon: BatteryLow, subtitle: 'Lack of energy' },
    { label: 'Moderate', value: 'MODERATE', icon: BatteryMedium, subtitle: 'Balanced energy' },
    { label: 'High', value: 'HIGH', icon: BatteryFull, subtitle: 'Energetic' },
    { label: 'Very high', value: 'VERY_HIGH', icon: BatteryCharging, subtitle: 'Exceptional energy' },
]

export const moodOptions = [
    { label: 'Happy', value: 'HAPPY', icon: Smile, subtitle: 'Feeling joyful' },
    { label: 'Calm', value: 'CALM', icon: SmilePlus, subtitle: 'Feeling relaxed' },
    { label: 'Neutral', value: 'NEUTRAL', icon: Meh, subtitle: 'Feeling fine' },
    { label: 'Anxious', value: 'ANXIOUS', icon: Frown, subtitle: 'Feeling worried' },
    { label: 'Irritable', value: 'IRRITABLE', icon: Annoyed, subtitle: 'Feeling frustrated' },]