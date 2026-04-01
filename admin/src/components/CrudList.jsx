import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit, Trash2, Save, X, Upload, CheckCircle } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const CrudList = ({ title, apiUrl, fields }) => {
    const modules = {
        toolbar: [
            [{ 'header': [1, 2, false] }],
            ['bold', 'italic', 'underline', 'strike', 'blockquote'],
            [{'list': 'ordered'}, {'list': 'bullet'}],
            ['link', 'clean']
        ],
    };

    const [items, setItems] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [currentItem, setCurrentItem] = useState(null);
    const [formData, setFormData] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchItems();
    }, [apiUrl]);

    const fetchItems = async () => {
        try {
            const res = await axios.get(apiUrl);
            setItems(res.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setError('Failed to fetch items');
            setLoading(false);
        }
    };

    const handleEdit = (item) => {
        setCurrentItem(item);
        setFormData(item);
        setIsEditing(true);
        setError('');
    };

    const handleAdd = () => {
        setCurrentItem(null);
        // Default values for new items
        const defaultValues = fields.reduce((acc, f) => {
            if (f.type === 'date') {
                return { ...acc, [f.name]: new Date().toISOString().split('T')[0] };
            }
            return { ...acc, [f.name]: '' };
        }, {});
        setFormData(defaultValues);
        setIsEditing(true);
        setError('');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this?')) return;
        try {
            await axios.delete(`${apiUrl}/${id}`);
            fetchItems();
            setMessage(`${title} deleted successfully!`);
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error(error);
            setError('Delete failed');
            setTimeout(() => setError(''), 3000);
        }
    };

    const handleUpload = async (e, fieldName) => {
        const file = e.target.files[0];
        const fd = new FormData();
        fd.append('image', file);
        try {
            const res = await axios.post('http://localhost:5000/api/upload', fd);
            setFormData(prev => ({ ...prev, [fieldName]: res.data.url }));
            setError('');
        } catch (error) {
            console.error(error);
            setError('Image upload failed');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');
        try {
            if (currentItem) {
                await axios.put(`${apiUrl}/${currentItem._id}`, formData);
                setMessage(`${title} updated successfully!`);
            } else {
                await axios.post(apiUrl, formData);
                setMessage(`${title} added successfully!`);
            }
            
            setFormData(fields.reduce((acc, f) => ({ ...acc, [f.name]: '' }), {}));
            setCurrentItem(null);
            setIsEditing(false);
            fetchItems();
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            console.error('Submit error:', error.response?.data || error.message);
            const errMsg = error.response?.data?.message || 'Save failed';
            setError(errMsg);
            // Don't auto-clear validation errors so the user can see what's wrong
        }
        setSaving(false);
    };

    // Helper to find title/name field for table display
    const getDisplayTitle = (item) => item.title || item.name || item.label || 'No Title';

    // Helper to find image field for table display
    const getImageField = () => fields.find(f => f.type === 'image')?.name;

    if (loading) return <div className="text-white p-10 font-black italic uppercase tracking-widest animate-pulse">Loading...</div>;

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">{title} Manager</h1>
                <div className="flex items-center gap-4">
                    {message && <div className="text-green-500 font-bold flex items-center bg-green-500/10 px-4 py-2 rounded-xl border border-green-500/20 animate-in fade-in zoom-in duration-300">
                        <CheckCircle className="mr-2" size={18} /> {message}
                    </div>}
                    {error && <div className="text-red-500 font-bold flex items-center bg-red-500/10 px-4 py-2 rounded-xl border border-red-500/20 animate-in fade-in slide-in-from-top-2 duration-300">
                        <X className="mr-2" size={18} /> {error}
                    </div>}
                    {!isEditing && (
                        <button 
                            onClick={handleAdd}
                            className="bg-accent-gold text-primary px-6 py-3 rounded-xl font-black italic uppercase text-xs flex items-center hover:scale-105 transition-all shadow-xl hover:shadow-accent-gold/20"
                        >
                            <Plus className="mr-2" size={18} /> Add New {title}
                        </button>
                    )}
                </div>
            </div>

            {isEditing ? (
                <div className="bg-primary/50 border border-white/5 p-8 rounded-[30px] space-y-6 shadow-2xl backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex justify-between items-center pb-4 border-b border-white/5">
                        <h2 className="text-xl font-black italic uppercase text-white tracking-widest">{currentItem ? 'Edit' : 'Add New'} {title}</h2>
                        <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white transition-all"><X /></button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {fields.map(field => (
                                <div key={field.name} className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                                    <label className="text-[10px] font-bold text-accent-gold uppercase tracking-widest ml-1">{field.label}</label>
                                {field.type === 'textarea' ? (
                                    <div className="quill-editor bg-bg-dark rounded-xl border border-white/10 overflow-hidden min-h-[200px]">
                                        <ReactQuill
                                            theme="snow"
                                            value={formData[field.name] || ''}
                                            onChange={val => setFormData({ ...formData, [field.name]: val })}
                                            modules={modules}
                                            className="text-white"
                                        />
                                    </div>
                                ) : field.type === 'image' ? (
                                    <div className="flex flex-col gap-4 mt-1">
                                        <div className="flex gap-4">
                                            <input
                                                value={formData[field.name] || ''}
                                                onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                                                className="flex-1 bg-bg-dark border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-accent-gold transition-all"
                                                placeholder="URL or Upload..."
                                            />
                                            <label className="bg-accent-purple text-white px-6 rounded-xl font-black italic uppercase tracking-widest text-[10px] flex items-center cursor-pointer hover:bg-accent-purple/80 transition-all border border-white/5">
                                                <Upload size={16} className="mr-2" />
                                                Upload
                                                <input type="file" className="hidden" onChange={(e) => handleUpload(e, field.name)} />
                                            </label>
                                        </div>
                                        {formData[field.name] && <img src={formData[field.name]} className="h-32 object-cover rounded-xl border border-white/10 shadow-lg" />}
                                    </div>
                                ) : field.type === 'array' ? (
                                    <div className="space-y-4 mt-1">
                                        {(formData[field.name] || []).map((item, index) => (
                                            <div key={index} className="flex gap-4 items-end bg-white/5 p-4 rounded-xl relative group/item">
                                                {field.subFields.map(sub => (
                                                    <div key={sub.name} className="flex-1 space-y-1">
                                                        <label className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">{sub.label}</label>
                                                        <input 
                                                            value={item[sub.name] || ''}
                                                            onChange={e => {
                                                                const newArr = [...(formData[field.name] || [])];
                                                                newArr[index] = { ...newArr[index], [sub.name]: e.target.value };
                                                                setFormData({ ...formData, [field.name]: newArr });
                                                            }}
                                                            className="w-full bg-bg-dark border border-white/10 rounded-lg px-3 py-2 text-white text-xs outline-none focus:ring-1 focus:ring-accent-gold"
                                                        />
                                                    </div>
                                                ))}
                                                <button 
                                                    type="button"
                                                    onClick={() => {
                                                        const newArr = (formData[field.name] || []).filter((_, i) => i !== index);
                                                        setFormData({ ...formData, [field.name]: newArr });
                                                    }}
                                                    className="p-2 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        ))}
                                        <button 
                                            type="button"
                                            onClick={() => {
                                                const newArr = [...(formData[field.name] || []), field.subFields.reduce((acc, s) => ({ ...acc, [s.name]: '' }), {})];
                                                setFormData({ ...formData, [field.name]: newArr });
                                            }}
                                            className="w-full py-3 bg-white/5 border border-dashed border-white/20 rounded-xl text-accent-gold hover:bg-white/10 transition-all flex items-center justify-center font-bold italic uppercase text-[10px] tracking-widest gap-2"
                                        >
                                            <Plus size={14} /> Add {field.label.slice(0, -1)}
                                        </button>
                                    </div>
                                ) : field.type === 'number' ? (
                                    <input
                                        type="number"
                                        min={field.min || 1}
                                        max={field.max || 5}
                                        value={formData[field.name] || ''}
                                        onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                                        className="w-full bg-bg-dark border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-accent-gold transition-all"
                                        required
                                    />
                                ) : field.type === 'date' ? (
                                    <input
                                        type="date"
                                        value={formData[field.name] ? formData[field.name].split('T')[0] : ''}
                                        onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                                        className="w-full bg-bg-dark border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-accent-gold transition-all [color-scheme:dark]"
                                        required
                                    />
                                ) : (
                                    <input
                                        value={formData[field.name] || ''}
                                        onChange={e => setFormData({ ...formData, [field.name]: e.target.value })}
                                        className="w-full bg-bg-dark border border-white/10 rounded-xl px-5 py-4 text-white outline-none focus:ring-2 focus:ring-accent-gold transition-all"
                                        required
                                    />
                                )}
                                </div>
                            ))}
                        </div>
                        <button 
                            disabled={saving}
                            className="w-full bg-accent-gold text-primary p-5 rounded-2xl font-black italic uppercase tracking-widest text-sm flex items-center justify-center hover:scale-[1.01] active:scale-100 transition-all disabled:opacity-50 shadow-xl shadow-accent-gold/10"
                        >
                            <Save className="mr-2" size={20} /> {saving ? 'Saving...' : `Save ${title}`}
                        </button>
                    </form>
                </div>
            ) : (
                <div className="bg-primary/50 border border-white/5 rounded-[30px] overflow-hidden shadow-2xl backdrop-blur-sm overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                            <tr className="border-b border-white/5 bg-white/5">
                                {getImageField() && <th className="px-6 py-4 text-[10px] font-black italic uppercase tracking-widest text-accent-gold">Preview</th>}
                                {fields.filter(f => f.type !== 'image' && f.type !== 'textarea' && f.type !== 'array').map(field => (
                                    <th key={field.name} className="px-6 py-4 text-[10px] font-black italic uppercase tracking-widest text-accent-gold">{field.label}</th>
                                ))}
                                <th className="px-6 py-4 text-[10px] font-black italic uppercase tracking-widest text-accent-gold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {items.map((item) => (
                                <tr key={item._id} className="group hover:bg-white/5 transition-all">
                                    {getImageField() && (
                                        <td className="px-6 py-4">
                                            {item[getImageField()] ? (
                                                <img src={item[getImageField()]} className="w-16 h-12 object-cover rounded-lg border border-white/10 shadow-sm transition-transform duration-500 group-hover:scale-110" alt="" />
                                            ) : (
                                                <div className="w-16 h-12 bg-bg-dark rounded-lg flex items-center justify-center text-[8px] font-bold uppercase text-white/10">No Image</div>
                                            )}
                                        </td>
                                    )}
                                    {fields.filter(f => f.type !== 'image' && f.type !== 'textarea' && f.type !== 'array').map(field => (
                                        <td key={field.name} className="px-6 py-4">
                                            <span className="text-xs font-bold italic uppercase text-white/90 truncate block max-w-[200px]">
                                                {item[field.name] || '—'}
                                            </span>
                                        </td>
                                    ))}
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                            <button 
                                                onClick={() => handleEdit(item)} 
                                                className="p-2.5 bg-white/5 rounded-xl hover:bg-accent-gold hover:text-primary transition-all text-white shadow-xl hover:shadow-accent-gold/20"
                                                title="Edit"
                                            >
                                                <Edit size={16} />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(item._id)} 
                                                className="p-2.5 bg-white/5 rounded-xl hover:bg-red-500 transition-all text-white shadow-xl hover:shadow-red-500/20"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {items.length === 0 && (
                                <tr>
                                    <td colSpan={fields.length + 1} className="px-6 py-20 text-center text-gray-500 font-bold uppercase tracking-widest italic opacity-50">
                                        No items available in {title}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default CrudList;
