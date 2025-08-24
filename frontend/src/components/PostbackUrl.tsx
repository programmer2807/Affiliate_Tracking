import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PostbackUrl = () => {
  const navigate = useNavigate();
  const affiliateId = localStorage.getItem('affiliateId');

  React.useEffect(() => {
    if (!affiliateId) {
      navigate('/');
    }
  }, [affiliateId, navigate]);

  const [copied, setCopied] = useState(false);
  const baseUrl = 'http://localhost:8080';
  const postbackUrl = `${baseUrl}/api/postback?affiliate_id=${affiliateId}&click_id={click_id}&amount={amount}&currency={currency}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Your Postback URL</h2>
      <div className="bg-white shadow-md rounded-lg p-6">
        <p className="text-gray-600 mb-4">
          Use this URL format for advertisers to send conversion data:
        </p>
        <div className="bg-gray-100 p-4 rounded-md flex items-center justify-between">
          <code className="text-sm break-all flex-1">{postbackUrl}</code>
          <button
            onClick={() => handleCopy(postbackUrl)}
            className="ml-4 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">Parameters:</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li><code>affiliate_id</code>: Your affiliate ID (pre-filled)</li>
            <li><code>click_id</code>: The click ID from the tracking link</li>
            <li><code>amount</code>: The conversion amount</li>
            <li><code>currency</code>: The currency code (e.g., USD, EUR)</li>
          </ul>
        </div>
        <div className="mt-6 p-4 bg-blue-50 rounded-md">
          <h3 className="text-lg font-semibold mb-2 text-blue-800">Example Click URL:</h3>
          <div className="flex items-center justify-between">
            <code className="text-sm break-all text-blue-600 flex-1">
              {baseUrl}/api/click?affiliate_id={affiliateId}&campaign_id=CAMPAIGN_ID&click_id=CLICK_ID
            </code>
            <button
              onClick={() => handleCopy(`${baseUrl}/api/click?affiliate_id=${affiliateId}&campaign_id=CAMPAIGN_ID&click_id=CLICK_ID`)}
              className="ml-4 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostbackUrl;
